const BASE_URL = 'https://jsonplaceholder.typicode.com/todos'

export async function getTasks() {
    const res = await fetch(`${BASE_URL}?_limit=10`)
    if (!res.ok) throw new Error('Erreur lors de la récupération des tâches')
    const data = await res.json()
    return data.map(task => ({
        id: task.id,
        title: task.title,
        description: `Description simulée pour la tâche #${task.id}`,
        priority: task.id % 3 === 0 ? 'high' : task.id % 2 === 0 ? 'medium' : 'low',
        done: task.completed,
    }))
}

export async function createTask(taskData) {
    const res = await fetch(BASE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            title: taskData.title,
            completed: taskData.done,
            userId: 1,
        }),
    })
    if (!res.ok) throw new Error('Erreur lors de la création de la tâche')
    // L'API retourne toujours le même id (201), on simule un id unique côté client
    return {
        ...taskData,
        id: Date.now(),
    }
}

export async function deleteTask(id) {
    const res = await fetch(`${BASE_URL}/${id}`, {
        method: 'DELETE',
    })
    if (!res.ok) throw new Error('Erreur lors de la suppression de la tâche')
}
