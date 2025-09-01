import styles from "./ArticleOne.module.css"

function ArticleOne() {
  return (
    <div>
        <h2>Article one</h2>
        <p className={styles.texto}>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin sit amet varius dui. Aliquam aliquet pellentesque sodales. In rutrum dui vel euismod efficitur. Phasellus finibus tempus leo, porttitor aliquet dolor feugiat et. Interdum et malesuada fames ac ante ipsum primis in faucibus. Nullam a massa condimentum erat ultrices volutpat ac sed ipsum.</p>
    </div>
  )
}

export default ArticleOne