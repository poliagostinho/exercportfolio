import styles from './SobreMim.module.css';
import fotoSobreMim from '../../assets/minhafoto.jpg';

function SobreMim() {
    return(
        <div>
            <h3 className={styles.subtitulo}>Oi, eu sou a Poliana!</h3>

            <img src={fotoSobreMim} alt="Foto" className={styles.fotoSobreMim}/>

            <p className={styles.paragrafo}>
            Sou estudante do curso de Desenvolvimento de Sistemas e estou em constante evolução na área de tecnologia. Durante minha formação, tive a oportunidade de explorar diferentes linguagens e ferramentas, realizando projetos que envolveram C# e JavaScript, tanto no desenvolvimento Frontend quanto no Backend. Essas experiências me permitiram compreender melhor todo o processo de construção de aplicações, desde a interface do usuário até a lógica por trás do sistema.
            Tenho grande interesse em ampliar meus conhecimentos e aplicar minhas habilidades em novos desafios, buscando sempre aprimorar minha capacidade de resolver problemas, trabalhar em equipe e desenvolver soluções criativas e funcionais.
            </p>
            
    </div>
    )
}

export default SobreMim;