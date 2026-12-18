import styles from './Tag.module.css';

/** Small pill tag. tone: neutral | paid | waiting | refused | accent | onchain | client */
export default function Tag({ children, tone = 'neutral', title }) {
  return (
    <span className={`${styles.tag} ${styles[tone]}`} title={title}>
      {children}
    </span>
  );
}
