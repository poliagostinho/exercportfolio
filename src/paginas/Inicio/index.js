import styles from './Inicio.module.css';
import Banner from '../../componentes/Banner';

function Inicio(){
    return(
        <div className={styles.inicioFundo}>
            <Banner />
        </div>
    )
}

export default Inicio;