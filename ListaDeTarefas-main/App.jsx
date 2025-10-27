// App.jsx

import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ActivityIndicator, Alert, StatusBar } from 'react-native';
import * as api from './api/tasks'; // importa as funcoes da api
import TaskList from './components/TaskList.jsx';
import TaskForm from './components/TaskForm.jsx';

export default function App() {
  // controla qual tela ta aparecendo (lista ou formulario)
  const [currentView, setCurrentView] = useState('list');
  
  // guarda as tarefas e se ta carregando
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // guarda qual tarefa ta sendo editada
  const [selectedTask, setSelectedTask] = useState(null);

  // busca as tarefas da api
  const fetchTasks = async () => {
    try {
      setIsLoading(true);
      const data = await api.getTasks();
      setTasks(data);
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível carregar as tarefas.');
    } finally {
      setIsLoading(false);
    }
  };

  // roda uma vez quando o app abre pra carregar as tarefas
  useEffect(() => {
    fetchTasks();
  }, []);

  // abre o formulario pra criar uma nova tarefa
  const handleAdd = () => {
    setSelectedTask(null);
    setCurrentView('form');
  };

  // abre o formulario pra editar uma tarefa existente
  const handleEdit = (task) => {
    setSelectedTask(task);
    setCurrentView('form');
  };

  // volta pra tela de lista sem salvar nada
  const handleCancel = () => {
    setSelectedTask(null);
    setCurrentView('list');
  };

  // salva a tarefa (cria ou atualiza)
  const handleSave = async (taskData) => {
    console.log('handleSave foi chamado. Tarefa selecionada:', selectedTask);
    
    try {
      setIsLoading(true);
      if (selectedTask) { 
        // se ja tiver uma tarefa, atualiza
        await api.updateTask(selectedTask.ID, taskData);
      } else {
        // senao cria uma nova
        await api.createTask(taskData);
      }
      
      // recarrega a lista e volta pra tela principal
      await fetchTasks(); 
      setCurrentView('list');
      setSelectedTask(null);
      
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível salvar a tarefa.');
      setIsLoading(false);
    }
  };

  // apaga uma tarefa
  const handleDelete = async (id) => {
    try {
      setIsLoading(true);
      await api.deleteTask(id);
      await fetchTasks(); // recarrega a lista
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível excluir a tarefa.');
      setIsLoading(false);
    }
  };

  // decide qual tela mostrar
  const renderContent = () => {
    // mostra o carregando se ainda ta puxando as tarefas
    if (isLoading && tasks.length === 0) {
      return <ActivityIndicator size="large" style={styles.loader} />;
    }

    // se estiver no formulario, mostra ele
    if (currentView === 'form') {
      return (
        <TaskForm
          task={selectedTask}
          onSave={handleSave}
          onCancel={handleCancel}
        />
      );
    }

    // senao mostra a lista
    return (
      <TaskList
        tasks={tasks}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onAdd={handleAdd}
      />
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      {/* mostra o carregando por cima de tudo quando ta salvando ou apagando */}
      {isLoading && tasks.length > 0 && <ActivityIndicator size="large" style={styles.overlayLoader} />}
      {renderContent()}
    </View>
  );
}

// estilos da tela principal
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlayLoader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(255,255,255,0.7)',
    zIndex: 10,
  }
});
