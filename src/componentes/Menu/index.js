import styles from './Menu.module.css';
import MenuLink from '../MenuLink';
import meuNome from 'assets/LogoNome.png'

function Menu () {

    return(
        <header className={styles.cabecalho}>
            <img className={styles.imagem} src={meuNome} />
            <nav className={styles.navegacao}>

                <MenuLink to='/'>
                    Home
                </MenuLink>
                <MenuLink to="/sobremim">
                    Sobre Mim
                </MenuLink>
                <MenuLink to="/projetos">
                    Projetos
                </MenuLink>     
            </nav>
        </header>
    )
}

export default Menu;