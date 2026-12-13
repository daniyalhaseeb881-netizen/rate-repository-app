import { View, Pressable, Alert, Platform, StyleSheet } from 'react-native';
import { useNavigate } from 'react-router-native';
import { format } from 'date-fns';
import Text from './Text';
import theme from '../theme';

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.white,
    padding: 15,
  },
  mainRow: {
    flexDirection: 'row',
  },
  ratingCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ratingText: {
    color: theme.colors.primary,
  },
  content: {
    flex: 1,
    paddingLeft: 15,
  },
  dateText: {
    marginTop: 2,
    marginBottom: 6,
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
    gap: 12,
  },
  viewButton: {
    flex: 1,
    backgroundColor: theme.colors.primary,
    borderRadius: 4,
    paddingVertical: 12,
    alignItems: 'center',
  },
  deleteButton: {
    flex: 1,
    backgroundColor: theme.colors.error,
    borderRadius: 4,
    paddingVertical: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: theme.colors.white,
  },
});

const ReviewItem = ({ review, showRepositoryName = false, onDelete }) => {
  const navigate = useNavigate();

  const formattedDate = format(new Date(review.createdAt), 'dd MMM yyyy');
  const headingTitle = showRepositoryName
    ? review.repository?.fullName
    : review.user?.username;

  const confirmDelete = () => {
    if (Platform.OS === 'web') {
      if (window.confirm('Are you sure you want to delete this review?')) {
        onDelete(review.id);
      }
      return;
    }

    Alert.alert(
      'Delete review',
      'Are you sure you want to delete this review?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => onDelete(review.id),
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.mainRow}>
        <View style={styles.ratingCircle}>
          <Text fontWeight="bold" fontSize="subheading" style={styles.ratingText}>
            {review.rating}
          </Text>
        </View>
        <View style={styles.content}>
          <Text fontWeight="bold" fontSize="subheading">
            {headingTitle}
          </Text>
          <Text color="textSecondary" style={styles.dateText}>
            {formattedDate}
          </Text>
          {review.text ? <Text>{review.text}</Text> : null}
        </View>
      </View>

      {showRepositoryName && (
        <View style={styles.actionsRow}>
          <Pressable
            style={styles.viewButton}
            onPress={() => navigate(`/repositories/${review.repositoryId}`)}
          >
            <Text fontWeight="bold" style={styles.buttonText}>
              View repository
            </Text>
          </Pressable>
          <Pressable style={styles.deleteButton} onPress={confirmDelete}>
            <Text fontWeight="bold" style={styles.buttonText}>
              Delete review
            </Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

export default ReviewItem;