// components/TaskForm.jsx

import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Switch, SafeAreaView } from 'react-native';

const TaskForm = ({ task, onSave, onCancel }) => {
  // cria os estados pra guardar o titulo, descricao e se ta concluida
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [completed, setCompleted] = useState(false);

  // se tiver uma task sendo passada, preenche os campos pra editar
  // se nao tiver, deixa tudo vazio pra criar nova
  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description);
      setCompleted(task.completed);
    } else {
      setTitle('');
      setDescription('');
      setCompleted(false);
    }
  }, [task]); // roda sempre que a task mudar

  // funcao que salva a tarefa
  const handleSave = () => {
    if (!title) {
      alert('Por favor, insira um título.');
      return;
    }
    
    // cria o objeto com as infos da tarefa
    const taskData = {
      title,
      description,
      completed,
    };
    
    onSave(taskData); // manda o objeto pra funcao de salvar la no app.jsx
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* titulo que muda se ta criando ou editando */}
      <Text style={styles.header}>
        {task ? 'Editar Tarefa' : 'Nova Tarefa'}
      </Text>
      
      {/* campo pra digitar o titulo */}
      <TextInput
        style={styles.input}
        placeholder="Título da Tarefa"
        value={title}
        onChangeText={setTitle}
      />
      
      {/* campo pra descricao */}
      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Descrição (opcional)"
        value={description}
        onChangeText={setDescription}
        multiline
      />
      
      {/* botaozinho pra marcar se ta concluida */}
      <View style={styles.switchContainer}>
        <Text>Concluída?</Text>
        <Switch
          value={completed}
          onValueChange={setCompleted}
        />
      </View>

      {/* botoes pra cancelar ou salvar */}
      <View style={styles.buttonContainer}>
        <Button title="Cancelar" onPress={onCancel} color="gray" />
        <Button title="Salvar" onPress={handleSave} />
      </View>
    </SafeAreaView>
  );
};

// estilos do formulario
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 15,
    paddingHorizontal: 10,
    borderRadius: 5,
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  switchContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 20,
  },
});

export default TaskForm;
