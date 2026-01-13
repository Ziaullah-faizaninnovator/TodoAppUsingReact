import { useState } from "react"

export const Todo = () => {
    const [items, setItems] = useState([
        { id: 1, text: "tuition", time: "09:34 AM", date: "Today" },
        { id: 2, text: "coding", time: "09:33 AM", date: "Today" },
        { id: 3, text: "Reading", time: "09:34 AM", date: "Today" },
        { id: 4, text: "saman", time: "10:15 AM", date: "Today" }
    ])
    const [newItem, setNewItem] = useState('')
    const [filter, setFilter] = useState('')

    const getCurrentTime = () => {
        const now = new Date()
        const time = now.toLocaleTimeString([], { 
            hour: '2-digit', 
            minute: '2-digit',
            hour12: true 
        })
        const date = now.toLocaleDateString([], { 
            weekday: 'short', 
            month: 'short', 
            day: 'numeric' 
        })
        return { time, date }
    }
    const addItem = () => {
        if (newItem.trim() !== '') {
            const { time, date } = getCurrentTime()
            const newTask = {
                id: Date.now(), // Unique ID based on timestamp
                text: newItem,
                time: time,
                date: date
            }
            setItems([...items, newTask])
            setNewItem('')
        }
    }
    const removeItem = (idToRemove) => {
        setItems(items.filter(item => item.id !== idToRemove))
    }

    // Fixed filter function
    const filterItems = items.filter((item) => {
        return item.text.toLowerCase().includes(filter.toLowerCase())
    })

    // Inline styles
    const styles = {
        container: {
            maxWidth: '500px',
            margin: '40px auto',
            padding: '25px',
            backgroundColor: '#f8f9fa',
            borderRadius: '12px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            fontFamily: 'Arial, sans-serif'
        },
        header: {
            textAlign: 'center',
            color: '#333',
            marginBottom: '25px',
            fontSize: '24px',
            fontWeight: '600'
        },
        inputContainer: {
            display: 'flex',
            gap: '10px',
            marginBottom: '20px'
        },
        input: {
            flex: 1,
            padding: '12px 15px',
            border: '2px solid #ddd',
            borderRadius: '8px',
            fontSize: '16px',
            outline: 'none',
            transition: 'border-color 0.3s'
        },
        inputFocus: {
            borderColor: '#4a90e2'
        },
        button: {
            padding: '12px 24px',
            backgroundColor: '#4a90e2',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontSize: '16px',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'background-color 0.3s'
        },
        buttonHover: {
            backgroundColor: '#357abd'
        },
        filterContainer: {
            marginBottom: '20px'
        },
        filterInput: {
            width: '100%',
            padding: '12px 15px',
            border: '2px solid #ddd',
            borderRadius: '8px',
            fontSize: '16px',
            outline: 'none',
            transition: 'border-color 0.3s',
            boxSizing: 'border-box'
        },
        filterLabel: {
            display: 'block',
            marginBottom: '8px',
            fontWeight: '500',
            color: '#555'
        },
        taskList: {
            listStyle: 'none',
            padding: 0,
            margin: 0
        },
        taskItem: {
            backgroundColor: 'white',
            marginBottom: '12px',
            padding: '15px',
            borderRadius: '8px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            transition: 'transform 0.2s'
        },
        taskInfo: {
            display: 'flex',
            flexDirection: 'column',
            gap: '4px'
        },
        taskText: {
            fontSize: '16px',
            fontWeight: '500',
            color: '#333'
        },
        taskTime: {
            fontSize: '13px',
            color: '#666',
            display: 'flex',
            gap: '8px'
        },
        removeButton: {
            backgroundColor: '#ff6b6b',
            color: 'white',
            border: 'none',
            padding: '8px 16px',
            borderRadius: '6px',
            fontSize: '14px',
            fontWeight: '500',
            cursor: 'pointer',
            transition: 'background-color 0.3s'
        },
        removeButtonHover: {
            backgroundColor: '#ff5252'
        },
        emptyState: {
            textAlign: 'center',
            color: '#888',
            padding: '30px',
            fontSize: '16px'
        },
        stats: {
            display: 'flex',
            justifyContent: 'space-between',
            marginTop: '20px',
            paddingTop: '15px',
            borderTop: '1px solid #eee',
            color: '#666',
            fontSize: '14px'
        },
        filterInfo: {
            marginBottom: '15px',
            color: '#666',
            fontSize: '14px',
            textAlign: 'center'
        }
    }

    return (
        <div style={styles.container}>
            <h1 style={styles.header}>📝 Task Manager</h1>
            
            {/* Add Task Section */}
            <div style={styles.inputContainer}>
                <input 
                    type="text" 
                    placeholder="Enter a new task..." 
                    value={newItem} 
                    onChange={(e) => setNewItem(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addItem()}
                    style={styles.input}
                    onFocus={(e) => e.target.style.borderColor = styles.inputFocus.borderColor}
                    onBlur={(e) => e.target.style.borderColor = '#ddd'}
                />
                <button 
                    onClick={addItem}
                    style={styles.button}
                    onMouseEnter={(e) => e.target.style.backgroundColor = styles.buttonHover.backgroundColor}
                    onMouseLeave={(e) => e.target.style.backgroundColor = styles.button.backgroundColor}
                >
                    Add Task
                </button>
            </div>

            {/* Filter Section */}
            <div style={styles.filterContainer}>
                <label style={styles.filterLabel}>🔍 Search Tasks:</label>
                <input 
                    type="text" 
                    placeholder="Type to filter tasks..." 
                    value={filter} 
                    onChange={(e) => setFilter(e.target.value)}
                    style={styles.filterInput}
                    onFocus={(e) => e.target.style.borderColor = styles.inputFocus.borderColor}
                    onBlur={(e) => e.target.style.borderColor = '#ddd'}
                />
                {filter && (
                    <div style={styles.filterInfo}>
                        Showing {filterItems.length} of {items.length} tasks
                        {filterItems.length === 0 && " - No matches found"}
                    </div>
                )}
            </div>

            {/* Task List */}
            {filterItems.length > 0 ? (
                <>
                    <ul style={styles.taskList}>
                        {filterItems.map((item) => (
                            <li 
                                key={item.id} 
                                style={styles.taskItem}
                                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateX(5px)'}
                                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateX(0)'}
                            >
                                <div style={styles.taskInfo}>
                                    <span style={styles.taskText}>{item.text}</span>
                                    <div style={styles.taskTime}>
                                        <span>🕒 {item.time}</span>
                                        <span>📅 {item.date}</span>
                                    </div>
                                </div>
                                <button 
                                    onClick={() => removeItem(item.id)}
                                    style={styles.removeButton}
                                    onMouseEnter={(e) => e.target.style.backgroundColor = styles.removeButtonHover.backgroundColor}
                                    onMouseLeave={(e) => e.target.style.backgroundColor = styles.removeButton.backgroundColor}
                                >
                                    Remove
                                </button>
                            </li>
                        ))}
                    </ul>
                    
                    <div style={styles.stats}>
                        <span>Total tasks: {items.length}</span>
                        <span>Filtered: {filterItems.length}</span>
                        <span>Last updated: {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                </>
            ) : (
                items.length > 0 ? (
                    <div style={styles.emptyState}>
                        <p>🔍 No tasks match "{filter}"</p>
                        <p>Try a different search term.</p>
                    </div>
                ) : (
                    <div style={styles.emptyState}>
                        <p>🎉 No tasks yet!</p>
                        <p>Add your first task above to get started.</p>
                    </div>
                )
            )}
        </div>
    )
}