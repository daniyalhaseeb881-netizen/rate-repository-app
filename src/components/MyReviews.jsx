import { FlatList, View, StyleSheet } from 'react-native';
import { useQuery, useMutation } from '@apollo/client/react';
import ReviewItem from './ReviewItem';
import { ME } from '../graphql/queries';
import { DELETE_REVIEW } from '../graphql/mutations';

const styles = StyleSheet.create({
  separator: {
    height: 10,
  },
});

const ItemSeparator = () => <View style={styles.separator} />;

const MyReviews = () => {
  const { data, refetch } = useQuery(ME, {
    variables: { includeReviews: true },
    fetchPolicy: 'cache-and-network',
  });

  const [deleteReview] = useMutation(DELETE_REVIEW);

  const handleDelete = async (id) => {
    try {
      await deleteReview({ variables: { deleteReviewId: id } });
      refetch();
    } catch (e) {
      console.log(e);
    }
  };

  const reviews = data?.me?.reviews
    ? data.me.reviews.edges.map((edge) => edge.node)
    : [];

  return (
    <FlatList
      data={reviews}
      renderItem={({ item }) => (
        <ReviewItem
          review={item}
          showRepositoryName
          onDelete={handleDelete}
        />
      )}
      keyExtractor={({ id }) => id}
      ItemSeparatorComponent={ItemSeparator}
    />
  );
};

export default MyReviews;