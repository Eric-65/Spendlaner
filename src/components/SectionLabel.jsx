import styles from './SectionLabel.module.css';

/** Small mono label, rendered as "// Label". */
export default function SectionLabel({ children, as: Tag = 'p' }) {
  return (
    <Tag className={styles.label}>
      <span aria-hidden="true">// </span>
      {children}
    </Tag>
  );
}
