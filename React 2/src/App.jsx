import { useState } from 'react'
import './App.css'

//Dados mockados
const alunosIniciais = [
  { id: 1, nome: 'Ana', idade: 20, matricula: '2023001', curso: 'Administração', periodo: 'Noturno' },
  { id: 2, nome: 'Bruno', idade: 22, matricula: '2023002', curso: 'Engenharia', periodo: 'Diurno' },
  { id: 3, nome: 'Carlos', idade: 21, matricula: '2023003', curso: 'Medicina', periodo: 'Noturno' },
  { id: 4, nome: 'Diana', idade: 23, matricula: '2023004', curso: 'Direito', periodo: 'Diurno' },
  { id: 5, nome: 'Eduardo', idade: 20, matricula: '2023005', curso: 'Arquitetura', periodo: 'Noturno' },
]

function App() {
  const [alunos, setAlunos] = useState(alunosIniciais)
  const [formData, setFormData] = useState({ nome: '', idade: '',matricula: '', curso: '', periodo: ''})
  const [editando, setEditando] = useState(null)
  const [alunoEditandoID, setAlunoEditandoID] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (editando) {
      setAlunos(alunos.map(a => a.id === editando ? { ...formData, id:editando } : a))
      setEditando(null)
    } else {
      //Adicionar novo aluno
      const novoAluno = { ...formData, id: Date.now() }
      setAlunos([...alunos, novoAluno])
    }
    setFormData ({ nome: '', idade :'', matricula:'', curso:'', periodo:''})
  }

  return (
    <div className="App">
      <header>
        <h1>Sistema de Alunos - Senac (VITE)</h1>
        <p>React + Vite - Ambiente de desenvolvimento Rápido</p>
      </header>
      <div className='container'>
        {/*Formulario*/}
        <section className='form-section'>
          <h2>Editando ? 'Editar Aluno': 'Cadastrar Aluno'</h2>
          <form>
            <input type="text" placeholder='Nome' value={formData.nome}
             onChange={(e) => setFormData({ ...formData, nome: e.target.value })} />

             <input type="text" placeholder='Matricula' value={formData.matricula}
             onChange={(e) => setFormData({ ...formData, matricula: e.target.value })} />


          </form>
        </section>
      </div>
    </div>
  )
}

export default App
