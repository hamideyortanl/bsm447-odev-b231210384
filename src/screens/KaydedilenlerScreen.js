
import { useCallback, useState } from 'react';
import {
  Alert,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getFavorites, saveFavorites } from '../storage/favorites';

export default function KaydedilenlerScreen({ navigation }) {
  const [favorites, setFavorites] = useState([]);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const loadData = async () => {
    const list = await getFavorites();
    setFavorites(list);
  };

  // Ek Kural 4: Silmeden önce kullanıcıdan onay alınır.
  const confirmDelete = (player) => {
    Alert.alert(
      'Emin misiniz?',
      `${player.username} kaydedilenlerden çıkarılsın mı?`,
      [
        { text: 'Vazgeç', style: 'cancel' },
        {
          text: 'Sil',
          style: 'destructive',
          onPress: async () => {
            const updated = favorites.filter(
              (item) => item.player_id !== player.player_id
            );

            setFavorites(updated);
            await saveFavorites(updated);
          },
        },
      ]
    );
  };

  const renderItem = ({ item }) => (
    <View style={styles.row}>
      {/* Oyuncu bilgileri: Basıldığında detay ekranı açılır */}
      <Pressable
        style={styles.playerInfo}
        onPress={() =>
          navigation.navigate('Detay', { player: item })
        }
      >
        {item.avatar ? (
          <Image
            source={{ uri: item.avatar }}
            style={styles.avatar}
          />
        ) : (
          <View style={styles.avatarPlaceholder}>
            <Text style={styles.avatarLetter}>
              {item.username
                ? item.username[0].toUpperCase()
                : '?'}
            </Text>
          </View>
        )}

        <View style={styles.rowText}>
          <Text style={styles.name}>{item.username}</Text>
          <Text style={styles.detail}>
            Sıra #{item.rank} · Puan: {item.score}
          </Text>
        </View>
      </Pressable>

      {/* Çıkar butonu: Sadece silme onayını açar */}
      <Pressable
        style={styles.deleteBtn}
        onPress={() => confirmDelete(item)}
      >
        <Text style={styles.deleteBtnText}>Çıkar</Text>
      </Pressable>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={favorites}
        renderItem={renderItem}
        keyExtractor={(item) => String(item.player_id)}
        ItemSeparatorComponent={() => (
          <View style={styles.separator} />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>
            Henüz kaydedilmiş oyuncu yok.
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#fff',
  },
  playerInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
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
  deleteBtn: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: '#fee2e2',
  },
  deleteBtnText: {
    color: '#b91c1c',
    fontWeight: '700',
    fontSize: 13,
  },
  separator: {
    height: 1,
    marginLeft: 16,
    backgroundColor: '#e2e8f0',
  },
  empty: {
    padding: 40,
    textAlign: 'center',
    color: '#94a3b8',
    fontSize: 15,
  },
});
