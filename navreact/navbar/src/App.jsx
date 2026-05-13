import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import Footer from './components/Footer/Footer'

const App = () => {
    return (
        // min-vh-100 garante que a tela toda seja preenchida
        // flex-column organiza os itens em coluna (um embaixo do outro)
        <div className="min-vh-100 d-flex flex-column text-center text-dark fw-bold">
            <Navbar />
            <Hero />
            <Footer />
        </div>
    )
}

export default App