import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent } from '@/components/ui/card.jsx'
import { Code2, Mail, MessageCircle, Github, Linkedin, User, Briefcase, GraduationCap } from 'lucide-react'
import './App.css'

function App() {
  const [activeSection, setActiveSection] = useState('sobre')

  const skills = [
    { name: 'Python', level: 70 },
    { name: 'JavaScript', level: 65 },
    { name: 'React', level: 60 },
    { name: 'Node.js', level: 55 },
    { name: 'Git', level: 75 },
    { name: 'HTML/CSS', level: 80 },
  ]

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId)
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      {/* Header/Navigation */}
      <header className="fixed top-0 w-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-sm z-50">
        <nav className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Code2 className="w-6 h-6 text-blue-600" />
              <span className="text-xl font-bold text-slate-800 dark:text-slate-100">Gabriel Santos</span>
            </div>
            <div className="hidden md:flex gap-6">
              <button 
                onClick={() => scrollToSection('sobre')}
                className={`text-sm font-medium transition-colors hover:text-blue-600 ${activeSection === 'sobre' ? 'text-blue-600' : 'text-slate-600 dark:text-slate-300'}`}
              >
                Sobre
              </button>
              <button 
                onClick={() => scrollToSection('habilidades')}
                className={`text-sm font-medium transition-colors hover:text-blue-600 ${activeSection === 'habilidades' ? 'text-blue-600' : 'text-slate-600 dark:text-slate-300'}`}
              >
                Habilidades
              </button>
              <button 
                onClick={() => scrollToSection('formacao')}
                className={`text-sm font-medium transition-colors hover:text-blue-600 ${activeSection === 'formacao' ? 'text-blue-600' : 'text-slate-600 dark:text-slate-300'}`}
              >
                Formação
              </button>
              <button 
                onClick={() => scrollToSection('contato')}
                className={`text-sm font-medium transition-colors hover:text-blue-600 ${activeSection === 'contato' ? 'text-blue-600' : 'text-slate-600 dark:text-slate-300'}`}
              >
                Contato
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="mb-8 inline-block">
            <div className="w-32 h-32 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-5xl font-bold shadow-lg">
              G
            </div>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-slate-800 dark:text-slate-100 mb-4 animate-fade-in">
            Gabriel Santos do Nascimento
          </h1>
          <p className="text-2xl text-blue-600 dark:text-blue-400 mb-6 animate-fade-in-up">
            Desenvolvedor de Software Iniciante
          </p>
          <p className="text-lg text-slate-600 dark:text-slate-300 mb-8 max-w-2xl mx-auto animate-fade-in-up">
            Apaixonado por tecnologia e em constante aprendizado. Buscando oportunidades para contribuir em projetos inovadores e crescer profissionalmente na área de desenvolvimento de software.
          </p>
          <div className="flex gap-4 justify-center animate-fade-in-up">
            <Button 
              onClick={() => scrollToSection('contato')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg rounded-lg shadow-lg transition-all hover:scale-105"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Entre em Contato
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="py-20 px-4 bg-white dark:bg-slate-800/50">
        <div className="container mx-auto max-w-4xl">
          <div className="flex items-center gap-3 mb-8">
            <User className="w-8 h-8 text-blue-600" />
            <h2 className="text-4xl font-bold text-slate-800 dark:text-slate-100">Sobre Mim</h2>
          </div>
          <Card className="shadow-lg border-0 bg-gradient-to-br from-white to-slate-50 dark:from-slate-800 dark:to-slate-900">
            <CardContent className="p-8">
              <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
                Sou um desenvolvedor de software iniciante com grande entusiasmo por tecnologia e inovação. Minha jornada no mundo da programação começou com a curiosidade de entender como as coisas funcionam, e desde então tenho me dedicado ao aprendizado contínuo de novas linguagens, frameworks e ferramentas.
              </p>
              <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
                Acredito que o desenvolvimento de software é uma combinação de criatividade e lógica, e estou sempre em busca de desafios que me permitam aplicar e expandir meus conhecimentos. Meu objetivo é contribuir para projetos que façam a diferença e, ao mesmo tempo, crescer profissionalmente em um ambiente colaborativo.
              </p>
              <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
                Estou aberto a oportunidades de trabalho, estágios e colaborações em projetos que me permitam desenvolver minhas habilidades e fazer parte de equipes inovadoras.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Skills Section */}
      <section id="habilidades" className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="flex items-center gap-3 mb-8">
            <Briefcase className="w-8 h-8 text-blue-600" />
            <h2 className="text-4xl font-bold text-slate-800 dark:text-slate-100">Habilidades</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {skills.map((skill, index) => (
              <Card key={index} className="shadow-lg border-0 bg-white dark:bg-slate-800 hover:shadow-xl transition-all hover:scale-105">
                <CardContent className="p-6">
                  <div className="flex justify-between items-center mb-3">
                    <span className="font-semibold text-slate-800 dark:text-slate-100">{skill.name}</span>
                    <span className="text-sm text-slate-600 dark:text-slate-400">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-3 overflow-hidden">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-purple-600 h-full rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="mt-12">
            <h3 className="text-2xl font-semibold text-slate-800 dark:text-slate-100 mb-6">Outras Competências</h3>
            <div className="grid md:grid-cols-3 gap-4">
              <Card className="shadow-md border-0 bg-white dark:bg-slate-800">
                <CardContent className="p-6 text-center">
                  <Code2 className="w-12 h-12 text-blue-600 mx-auto mb-3" />
                  <h4 className="font-semibold text-slate-800 dark:text-slate-100 mb-2">Desenvolvimento Web</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Frontend e Backend</p>
                </CardContent>
              </Card>
              <Card className="shadow-md border-0 bg-white dark:bg-slate-800">
                <CardContent className="p-6 text-center">
                  <Github className="w-12 h-12 text-blue-600 mx-auto mb-3" />
                  <h4 className="font-semibold text-slate-800 dark:text-slate-100 mb-2">Controle de Versão</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Git e GitHub</p>
                </CardContent>
              </Card>
              <Card className="shadow-md border-0 bg-white dark:bg-slate-800">
                <CardContent className="p-6 text-center">
                  <GraduationCap className="w-12 h-12 text-blue-600 mx-auto mb-3" />
                  <h4 className="font-semibold text-slate-800 dark:text-slate-100 mb-2">Aprendizado Contínuo</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Sempre estudando</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="formacao" className="py-20 px-4 bg-white dark:bg-slate-800/50">
        <div className="container mx-auto max-w-4xl">
          <div className="flex items-center gap-3 mb-8">
            <GraduationCap className="w-8 h-8 text-blue-600" />
            <h2 className="text-4xl font-bold text-slate-800 dark:text-slate-100">Formação</h2>
          </div>
          <Card className="shadow-lg border-0 bg-gradient-to-br from-white to-slate-50 dark:from-slate-800 dark:to-slate-900">
            <CardContent className="p-8">
              <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
                Em constante processo de aprendizado através de cursos online, tutoriais, documentações oficiais e prática de projetos pessoais. Dedicado ao estudo de estruturas de dados, algoritmos, padrões de design e melhores práticas de desenvolvimento de software.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contato" className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="flex items-center gap-3 mb-8">
            <Mail className="w-8 h-8 text-blue-600" />
            <h2 className="text-4xl font-bold text-slate-800 dark:text-slate-100">Contato</h2>
          </div>
          <Card className="shadow-lg border-0 bg-gradient-to-br from-white to-slate-50 dark:from-slate-800 dark:to-slate-900">
            <CardContent className="p-8">
              <p className="text-lg text-slate-700 dark:text-slate-300 mb-8 text-center">
                Estou disponível para conversar sobre oportunidades, projetos ou apenas trocar ideias sobre tecnologia. Entre em contato!
              </p>
              <div className="flex flex-col gap-4 max-w-md mx-auto">
                <a 
                  href="https://wa.me/5566992463778" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 bg-green-600 hover:bg-green-700 text-white px-6 py-4 rounded-lg shadow-lg transition-all hover:scale-105"
                >
                  <MessageCircle className="w-6 h-6" />
                  <span className="font-semibold">WhatsApp: +55 66 99246-3778</span>
                </a>
                
                <div className="flex gap-4 justify-center mt-4">
                  <a 
                    href="https://github.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-slate-800 hover:bg-slate-900 text-white px-6 py-3 rounded-lg shadow-md transition-all hover:scale-105"
                  >
                    <Github className="w-5 h-5" />
                    <span>GitHub</span>
                  </a>
                  <a 
                    href="https://linkedin.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-lg shadow-md transition-all hover:scale-105"
                  >
                    <Linkedin className="w-5 h-5" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 bg-slate-900 text-white">
        <div className="container mx-auto max-w-4xl text-center">
          <p className="text-slate-400">
            © {new Date().getFullYear()} Gabriel Santos do Nascimento. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App

