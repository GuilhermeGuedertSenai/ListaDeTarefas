// url base da api (bd onde ficam os dados)
const API_PREFIX = 'https://68f776e0f7fb897c6615ec01.mockapi.io/api/tasks';

// nome do recurso que vamos usar (tarefas)
const RESOURCE = 'tasks';

// função que pega todas as tarefas da api
export const getTasks = async () => {
  try {
    const response = await fetch(`${API_PREFIX}/${RESOURCE}`);
    if (!response.ok) {
      throw new Error('Erro ao buscar tarefas');
    }
    return await response.json();
  } catch (error) {
    console.error('getTasks error:', error);
    throw error;
  }
};

// função que cria uma nova tarefa
export const createTask = async (taskData) => {
  try {
    const response = await fetch(`${API_PREFIX}/${RESOURCE}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(taskData),
    });
    if (!response.ok) {
      throw new Error('Erro ao criar tarefa');
    }
    return await response.json();
  } catch (error) {
    console.error('createTask error:', error);
    throw error;
  }
};

// função que atualiza uma tarefa já existente
export const updateTask = async (id, taskData) => {
  try {
    const response = await fetch(`${API_PREFIX}/${RESOURCE}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(taskData),
    });
    if (!response.ok) {
      throw new Error('Erro ao atualizar tarefa');
    }
    return await response.json();
  } catch (error) {
    console.error('updateTask error:', error);
    throw error;
  }
};

// função que apaga uma tarefa pelo id
export const deleteTask = async (id) => {
  try {
    const response = await fetch(`${API_PREFIX}/${RESOURCE}/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      throw new Error('Erro ao excluir tarefa');
    }
    return await response.json();
  } catch (error) {
    console.error('deleteTask error:', error);
    throw error;
  }
};
