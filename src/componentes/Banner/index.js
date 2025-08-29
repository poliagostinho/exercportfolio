import styles from './Banner.module.css';

function Banner(){
    return(
        <div className={styles.bannerFundo}>
            <h1 className={styles.titulo}>
                Seja bem vindo!
            </h1>
            <p className={styles.paragrafo}>
            Aqui você vai encontrar uma variedade de projetos que demonstram minhas habilidades, 
            <br></br>criatividade e a constante busca por conhecimento. 
            <br></br>Cada projeto é uma oportunidade para mostrar como resolvo desafios, <br></br>aplico as melhores práticas e construo experiências digitais fluidas e eficientes.<br></br>
            Sinta-se à vontade para explorar e conhecer um pouco mais sobre <br></br>minha jornada no mundo da programação.
            </p>
        </div>
    )
}

export default Banner;