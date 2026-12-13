import { useMutation, useApolloClient } from '@apollo/client/react';
import { AUTHENTICATE } from '../graphql/mutations';
import useAuthStorage from './useAuthStorage';

const useSignIn = () => {
  const authStorage = useAuthStorage();
  const apolloClient = useApolloClient();
  const [mutate, result] = useMutation(AUTHENTICATE);

  const signIn = async ({ username, password }) => {
    const mutationResult = await mutate({
      variables: {
        credentials: { username, password },
      },
    });

    const accessToken = mutationResult.data?.authenticate?.accessToken;
    if (accessToken) {
      await authStorage.setAccessToken(accessToken);
      apolloClient.resetStore();
    }

    return mutationResult;
  };

  return [signIn, result];
};

export default useSignIn;