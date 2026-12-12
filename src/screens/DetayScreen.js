import { useEffect, useState } from 'react';
import {
  Alert,
  Image,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { getFavorites, saveFavorites } from '../storage/favorites';

// Country URL'sinin son 2 harfinden (ör. .../country/US -> US) bayrak emojisi üretir
function getFlagEmoji(countryUrl) {
  if (!countryUrl) return '🏳️';
  const parts = countryUrl.split('/');
  const code = parts[parts.length - 1]?.toUpperCase();
  if (!code || code.length !== 2) return '🏳️';
  const codePoints = code
    .split('')
    .map((char) => 127397 + char.charCodeAt(0));
  return String.fromCodePoint(...codePoints);
}

// trend_score.direction alanına göre ok ve metin üretir
function getTrendText(trendScore) {
  if (!trendScore) return 'Veri yok';
  const dir = trendScore.direction;
  const delta = trendScore.delta ?? 0;
  if (dir === 'up') return `↑ +${delta} (Yükselişte)`;
  if (dir === 'down') return `↓ -${Math.abs(delta)} (Düşüşte)`;
  return `→ ${delta} (Sabit)`;
}

export default function DetayScreen({ route, navigation }) {
  const { player } = route.params;
  const [isSaved, setIsSaved] = useState(false);

  const countryCode = player.country ? player.country.split('/').pop() : '-';
  const flag = getFlagEmoji(player.country);

  useEffect(() => {
    navigation.setOptions({ title: player.username });
    checkIfSaved();
  }, [player.player_id]);

  const checkIfSaved = async () => {
    const current = await getFavorites();
    const exists = current.some((item) => item.player_id === player.player_id);
    setIsSaved(exists);
  };

  const removePlayer = async () => {
    const current = await getFavorites();
    const updated = current.filter((item) => item.player_id !== player.player_id);
    await saveFavorites(updated);
    setIsSaved(false);
  };

  const handleToggleSave = async () => {
    const current = await getFavorites();
    if (isSaved) {
      // Ek Kural 4: Silerken onay
      Alert.alert(
        'Kaydedilenlerden Çıkar',
        `${player.username} kaydını silmek istediğinize emin misiniz?`,
        [
          { text: 'Vazgeç', style: 'cancel' },
          { text: 'Sil', style: 'destructive', onPress: removePlayer },
        ]
      );
    } else {
      const updated = [player, ...current];
      await saveFavorites(updated);
      setIsSaved(true);
    }
  };

  const openProfile = () => {
    if (player.url) {
      Linking.openURL(player.url);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.headerCard}>
        {player.avatar ? (
          <Image source={{ uri: player.avatar }} style={styles.avatar} />
        ) : (
          <View style={styles.avatarPlaceholder}>
            <Text style={styles.avatarLetter}>
              {player.username ? player.username[0].toUpperCase() : '?'}
            </Text>
          </View>
        )}

        <Text style={styles.username}>
          {player.title ? `[${player.title}] ` : ''}
          {player.username}
        </Text>
        <Text style={styles.realName}>{player.name || 'Gerçek ad belirtilmemiş'}</Text>
        <Text style={styles.score}>Günlük Puan: {player.score} (Sıra #{player.rank})</Text>
      </View>

      <View style={styles.infoCard}>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Ünvan (Title)</Text>
          <Text style={styles.value}>{player.title || 'Yok'}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Ülke</Text>
          <Text style={styles.value}>{flag} {countryCode}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Puan Trendi</Text>
          <Text
            style={[
              styles.value,
              player.trend_score?.direction === 'up' && styles.trendUp,
              player.trend_score?.direction === 'down' && styles.trendDown,
            ]}
          >
            {getTrendText(player.trend_score)}
          </Text>
        </View>

        <View style={[styles.infoRow, { borderBottomWidth: 0 }]}>
          <Text style={styles.label}>Profil Adresi</Text>
          <Pressable onPress={openProfile}>
            <Text style={styles.linkText}>Chess.com'da Aç ↗</Text>
          </Pressable>
        </View>
      </View>

      <Pressable
        style={[styles.saveButton, isSaved ? styles.removeButton : styles.addButton]}
        onPress={handleToggleSave}
      >
        <Text style={styles.saveButtonText}>
          {isSaved ? 'Kaydedilenlerden Çıkar' : 'Kaydet'}
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#f8fafc',
    flexGrow: 1,
  },
  headerCard: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 20,
    alignItems: 'center',
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    marginBottom: 12,
    backgroundColor: '#e2e8f0',
  },
  avatarPlaceholder: {
    width: 88,
    height: 88,
    borderRadius: 44,
    marginBottom: 12,
    backgroundColor: '#1b6ca8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarLetter: {
    color: '#fff',
    fontSize: 34,
    fontWeight: '700',
  },
  username: {
    fontSize: 21,
    fontWeight: '700',
    color: '#0f172a',
  },
  realName: {
    fontSize: 15,
    color: '#64748b',
    marginTop: 4,
  },
  score: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1b6ca8',
    marginTop: 8,
  },
  infoCard: {
    backgroundColor: '#fff',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 6,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  label: {
    fontSize: 14,
    color: '#64748b',
    fontWeight: '600',
  },
  value: {
    fontSize: 15,
    color: '#0f172a',
    fontWeight: '600',
  },
  trendUp: {
    color: '#16a34a',
  },
  trendDown: {
    color: '#dc2626',
  },
  linkText: {
    fontSize: 14,
    color: '#1b6ca8',
    fontWeight: '700',
  },
  saveButton: {
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  addButton: {
    backgroundColor: '#1b6ca8',
  },
  removeButton: {
    backgroundColor: '#dc2626',
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});