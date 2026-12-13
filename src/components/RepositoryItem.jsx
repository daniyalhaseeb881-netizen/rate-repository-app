import { View, Image, StyleSheet } from 'react-native';
import Text from './Text';
import theme from '../theme';

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.white,
    padding: 15,
  },
  headerRow: {
    flexDirection: 'row',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 4,
  },
  headerInfo: {
    flex: 1,
    paddingLeft: 15,
    alignItems: 'flex-start',
  },
  description: {
    marginTop: 4,
    marginBottom: 8,
  },
  languageTag: {
    backgroundColor: theme.colors.primary,
    color: theme.colors.white,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    overflow: 'hidden',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 15,
  },
  statItem: {
    alignItems: 'center',
  },
});

const formatCount = (count) => {
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1)}k`;
  }
  return String(count);
};

const StatItem = ({ label, count }) => (
  <View style={styles.statItem}>
    <Text fontWeight="bold">{formatCount(count)}</Text>
    <Text color="textSecondary">{label}</Text>
  </View>
);

const RepositoryItem = ({ item }) => {
  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Image source={{ uri: item.ownerAvatarUrl }} style={styles.avatar} />
        <View style={styles.headerInfo}>
          <Text fontWeight="bold" fontSize="subheading">
            {item.fullName}
          </Text>
          <Text color="textSecondary" style={styles.description}>
            {item.description}
          </Text>
          <Text style={styles.languageTag}>{item.language}</Text>
        </View>
      </View>

      <View style={styles.statsRow}>
        <StatItem label="Stars" count={item.stargazersCount} />
        <StatItem label="Forks" count={item.forksCount} />
        <StatItem label="Reviews" count={item.reviewCount} />
        <StatItem label="Rating" count={item.ratingAverage} />
      </View>
    </View>
  );
};

export default RepositoryItem;