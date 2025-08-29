import styles from './SobreMim.module.css';
import fotoSobreMim from '../../assets/minhafoto.jpg';

function SobreMim() {
    return(
        <div>
            <h3 className={styles.subtitulo}>Oi, eu sou a Poliana!</h3>

            <img src={fotoSobreMim} alt="Foto" className={styles.fotoSobreMim}/>

            <p className={styles.paragrafo}>
                Sou estudante de Desenvolvimentos de Sistemas. 
                Tenho interesse em desenvolvimento web, inteligência artificial e automação. 
                Estou sempre buscando aprender novas habilidades e aprimorar meus conhecimentos.<br></br>
                Neste portfólio, compartilho meus aprendizados, projetos e reflexões sobre o mundo da tecnologia. 
                Espero que você encontre aqui conteúdos interessantes e inspiradores!<br></br>
                Sinta-se à vontade para entrar em contato comigo através das minhas redes sociais ou e-mail. 
                Estou sempre aberto a novas conexões e colaborações!<br></br>
                Obrigado por visitar meu portfólio e espero que você aproveite!
            </p>
            
    </div>
    )
}

export default SobreMim;