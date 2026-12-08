import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

const API_URL = 'https://api.chess.com/pub/leaderboards';

export default function LiderlerScreen({ navigation }) {
  // 1. DURUM (STATE) - Ders 9 yapısıyla aynı
  const [players, setPlayers] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 2. VERİYİ ÇEK (K16-d: daily varyantı)
  const loadLeaderboards = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error(`Sunucu hatası: ${response.status}`);
      }
      const json = await response.json();
      // K16-d varyantı: API bir nesne döner, içinden 'daily' dizisini alıyoruz
      setPlayers(json.daily || []);
    } catch (e) {
      console.log(e);
      setError('Liderlik tablosu yüklenemedi. İnternet bağlantınızı kontrol edin.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLeaderboards();
  }, []);

  // 3. BÜYÜK/KÜÇÜK HARFE DUYARSIZ ARAMA SÜZGECİ
  const filteredPlayers = players.filter((item) => {
    const query = search.trim().toLowerCase();
    if (!query) return true;
    const usernameMatch = item.username?.toLowerCase().includes(query);
    const nameMatch = item.name?.toLowerCase().includes(query);
    return usernameMatch || nameMatch;
  });

  // 4. SATIR ÇİZİMİ (rank, avatar, username, score)
  const renderPlayer = ({ item }) => (
    <Pressable
      style={styles.row}
      onPress={() => navigation.navigate('Detay', { player: item })}
    >
      <Text style={styles.rank}>#{item.rank}</Text>

      {item.avatar ? (
        <Image source={{ uri: item.avatar }} style={styles.avatar} />
      ) : (
        <View style={styles.avatarPlaceholder}>
          <Text style={styles.avatarLetter}>
            {item.username ? item.username[0].toUpperCase() : '?'}
          </Text>
        </View>
      )}

      <View style={styles.rowText}>
        <Text style={styles.name}>{item.username}</Text>
        <Text style={styles.detail}>
          {item.title ? `${item.title} · ` : ''}Puan: {item.score}
        </Text>
      </View>

      <Text style={styles.scoreBadge}>{item.score}</Text>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.subtitle}>Chess.com · Günlük (Daily) Sıralaması</Text>
      <TextInput
        style={styles.search}
        placeholder="Oyuncu ara (kullanıcı adı veya isim)..."
        placeholderTextColor="#94a3b8"
        value={search}
        onChangeText={setSearch}
        autoCapitalize="none"
      />

      {loading && (
        <ActivityIndicator size="large" color="#1b6ca8" style={styles.loader} />
      )}

      {!loading && error && (
        <View style={styles.errorBox}>
          <Text style={styles.errorText}>{error}</Text>
          <Pressable style={styles.retry} onPress={loadLeaderboards}>
            <Text style={styles.retryText}>Tekrar Dene</Text>
          </Pressable>
        </View>
      )}

      {!loading && !error && (
        <FlatList
          data={filteredPlayers}
          renderItem={renderPlayer}
          keyExtractor={(item) => String(item.player_id)}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          ListEmptyComponent={
            <Text style={styles.empty}>Aramanıza uygun oyuncu bulunamadı.</Text>
          }
        />
      )}
    </View>
  );
}

// STİLLER (Ders 8 ve Ders 9 stil yapısına uygun)
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
    paddingTop: 12,
  },
  search: {
    height: 44,
    marginHorizontal: 16,
    marginBottom: 10,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    backgroundColor: '#fff',
    fontSize: 15,
    color: '#0f172a',
  },
  loader: {
    marginTop: 40,
  },
  errorBox: {
    margin: 16,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    backgroundColor: '#fef2f2',
  },
  errorText: {
    color: '#b91c1c',
    textAlign: 'center',
  },
  retry: {
    marginTop: 12,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: '#b91c1c',
  },
  retryText: {
    color: '#fff',
    fontWeight: '700',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 10,
    paddingHorizontal: 16,
    backgroundColor: '#fff',
  },
  rank: {
    width: 34,
    fontSize: 14,
    fontWeight: '700',
    color: '#475569',
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#e2e8f0',
  },
  avatarPlaceholder: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#1b6ca8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarLetter: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 18,
  },
  rowText: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0f172a',
  },
  detail: {
    fontSize: 13,
    color: '#64748b',
    marginTop: 2,
  },
  scoreBadge: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1b6ca8',
  },
  separator: {
    height: 1,
    marginLeft: 16,
    backgroundColor: '#e2e8f0',
  },
  empty: {
    padding: 32,
    textAlign: 'center',
    color: '#94a3b8',
  },
  subtitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#475569',
    marginHorizontal: 16,
    marginBottom: 8,
  },
});