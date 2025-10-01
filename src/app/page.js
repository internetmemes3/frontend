'use client';

import { useWallet } from '@solana/wallet-adapter-react';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { useState, useEffect } from 'react';
import BubbleChart from './components/BubbleChart';
import Leaderboard from './components/Leaderboard';
import styles from './page.module.css';

export default function StakingDashboard() {
  const { connected, publicKey } = useWallet();
  const [stakingData, setStakingData] = useState([]);

  const mockStakingData = [
    { publicKey: '7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU', stakingAmount: 850000000 },
    { publicKey: '4vJ9JU1bJJE96FWSJKvHsmmFADCg4gpZQff4P3bkLKi', stakingAmount: 720000000 },
    { publicKey: '9WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM', stakingAmount: 650000000 },
    { publicKey: '6dNVEzyTyxVE7omuFWTzPY8rKnkXMn4JtZ8UhBx8VqG2', stakingAmount: 580000000 },
    { publicKey: '8qbHbw2BbbTHBW1sbeqakYXVKRQM8Ne7pLK7m6CVfeR', stakingAmount: 420000000 },
    { publicKey: '3C4njgQYPgKKdJsGrJzGEf8Hd8CYgdvZm2rJgYBYbN', stakingAmount: 380000000 },
    { publicKey: '5FHneW46xGXgs5mUiveU4sbTyGBzmstUspZC92UhjJM6', stakingAmount: 320000000 },
    { publicKey: '2cfk39xym8HcbxjkDs4586Hbbmz2wDPB8tWZ1bGU', stakingAmount: 285000000 },
    { publicKey: 'DjVE6JNiYqPL2QXyCUUh8rNjHrbz9hXHNYt99MQ59qw1', stakingAmount: 245000000 },
    { publicKey: 'GrDMoeqMLFjeXQ413H13pdDAiU21cqNb5YTmRJqpxnwA', stakingAmount: 195000000 },
    { publicKey: 'CuieVDEDtLo7FypA9SbLM9saXFdb1dsshEkyErMqkRQq', stakingAmount: 165000000 },
    { publicKey: 'BQcdHdAQW1hczDbBi9hiegXAR7A98Q73NCTxY3hVt7', stakingAmount: 140000000 },
    { publicKey: 'Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB', stakingAmount: 125000000 },
    { publicKey: 'testaddress111111111111111111111111111112', stakingAmount: 95000000 },
    { publicKey: 'TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA', stakingAmount: 85000000 },
    { publicKey: 'SysvarC1ock11111111111111111111111111111111', stakingAmount: 72000000 },
    { publicKey: 'SysvarRent111111111111111111111111111111111', stakingAmount: 68000000 },
    { publicKey: 'SysvarStakeHistory1111111111111111111111111', stakingAmount: 59000000 },
    { publicKey: 'Vote111111111111111111111111111111111111111', stakingAmount: 54000000 },
    { publicKey: 'Config1111111111111111111111111111111111111', stakingAmount: 42000000 },
    { publicKey: 'StakeConfig11111111111111111111111111111111', stakingAmount: 38000000 },
    { publicKey: 'Feature111111111111111111111111111111111111', stakingAmount: 32000000 },
    { publicKey: 'NativeLoader1111111111111111111111111111111', stakingAmount: 29000000 },
    { publicKey: 'Sysvar1nstructions1111111111111111111111111', stakingAmount: 26000000 }
  ];

  useEffect(() => {
    setStakingData(mockStakingData);
  }, []);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Staking Dashboard</h1>
        <WalletMultiButton className={styles.walletButton} />
      </div>
      
      {connected && (
        <div className={styles.connectedInfo}>
          <p>Connected: {publicKey?.toString().slice(0, 8)}...{publicKey?.toString().slice(-8)}</p>
        </div>
      )}

      <BubbleChart data={stakingData} margins={{ top: 120, bottom: 24, left: 12, right: 12 }} />
      
      <Leaderboard data={stakingData} />
    </div>
  );
}
