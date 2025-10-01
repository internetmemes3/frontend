'use client';

import styles from './Leaderboard.module.css';

export default function Leaderboard({ data }) {
  const formatAmount = (amount) => {
    if (amount >= 1000000) return `${(amount / 1000000).toFixed(1)}M`;
    if (amount >= 1000) return `${(amount / 1000).toFixed(1)}K`;
    return amount.toString();
  };

  const formatAddress = (addr) => `${addr.slice(0, 8)}...${addr.slice(-8)}`;

  const sortedData = [...data].sort((a, b) => b.stakingAmount - a.stakingAmount);

  return (
    <div className={styles.leaderboard}>
      <div className={styles.header}>
        <h2 className={styles.title}>STAKING LEADERBOARD</h2>
      </div>
      <div className={styles.table}>
        <div className={styles.tableHeader}>
          <div className={styles.rank}>RANK</div>
          <div className={styles.wallet}>WALLET</div>
          <div className={styles.amount}>AMOUNT</div>
        </div>
        <div className={styles.tableBody}>
          {sortedData.map((item, index) => (
            <div key={item.publicKey} className={styles.row}>
              <div className={styles.rank}>
                <span className={styles.rankNumber}>#{index + 1}</span>
              </div>
              <div className={styles.wallet}>
                <span className={styles.address}>{formatAddress(item.publicKey)}</span>
              </div>
              <div className={styles.amount}>
                <span className={styles.stakingAmount}>{formatAmount(item.stakingAmount)} SOL</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
