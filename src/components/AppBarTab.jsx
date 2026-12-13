import { View, StyleSheet } from 'react-native';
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

const AppBarTab = ({ title, to }) => {
  return (
    <Link to={to} underlayColor="transparent">
      <View style={styles.tab}>
        <Text fontWeight="bold" fontSize="subheading" style={styles.text}>
          {title}
        </Text>
      </View>
    </Link>
  );
};

export default AppBarTab;