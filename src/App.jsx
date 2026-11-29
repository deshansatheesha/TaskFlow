import './index.css'
import './App.css'
import './components/MainLayout.css'
import './components/PageHeader.css'
import './components/SettingPage.css'
import './components/SideBar.css'
import './components/StactCard.css'
import './components/TopBar.css'
import './components/Forms.css'

import TopBar from './components/TopBar';
import PageHeader from './components/PageHeader';
import StactCard from './components/StactCard';
import MainLayout from './components/MainLayout';
import SettingPage from './components/SettingPage';
import Forms from './components/Forms'
import { useState , useEffect } from 'react'


function App(){
  const [tasks, setTasks] = useState(() => {
        const savedTasks = localStorage.getItem('tasks');
        return savedTasks ? JSON.parse(savedTasks) : [];
    });

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);

  const addTask = (newTask) => {
    setTasks(currentTasks => [...currentTasks, {
        id: Date.now(),
        ...newTask
    }]);

    
  };  

  const deletetask = (id) => {
    const updatetask = tasks.filter(tasks => tasks.id !== id);

    setTasks(updatetask);
  }

  const updateTaskStatus = (id, newStatus) => {

    const updatedTasks = tasks.map(task =>
        task.id === id
            ? { ...task, status: newStatus }
            : task
    );

    setTasks(updatedTasks);
};

  return(
    <div id="dashboard-view" className="app">

      <div className='main'>
        <TopBar/>
         <main className="content">
           <Forms
              isOpen={isTaskModalOpen}
              onClose={() => setIsTaskModalOpen(false)}
              addTask={addTask}
            />
            <div id="page-dashboard">
                <PageHeader onOpenTask={() => setIsTaskModalOpen(true)}/>
                <StactCard mytasks={tasks}/>
                <MainLayout mytasks={tasks} select_deletetask={deletetask} updateTaskStatus={updateTaskStatus}/>
            </div>
            <div id="page-settings" hidden>
                <SettingPage/>
            </div>
          </main>
      </div>
   </div>
  );
}

export default App;