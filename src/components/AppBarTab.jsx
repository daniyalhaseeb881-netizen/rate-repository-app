import { View, Pressable, StyleSheet } from 'react-native';
import { Link } from 'react-router-native';
import Text from './Text';
import theme from '../theme';

const styles = StyleSheet.create({
  tab: {
    paddingHorizontal: 15,
    paddingVertical: 16,
  },
  text: {
    color: theme.colors.white,
  },
});

const AppBarTab = ({ title, to, onPress }) => {
  const content = (
    <View style={styles.tab}>
      <Text fontWeight="bold" fontSize="subheading" style={styles.text}>
        {title}
      </Text>
    </View>
  );

  if (to) {
    return (
      <Link to={to} underlayColor="transparent">
        {content}
      </Link>
    );
  }

  return <Pressable onPress={onPress}>{content}</Pressable>;
};

export default AppBarTab;