import {
    ApolloClient,
    InMemoryCache,
    HttpLink,
    ApolloLink,
  } from '@apollo/client';
  
  import awsExports from './../../aws-exports'; // From challenge repo
  
  const httpLink = new HttpLink({
    uri: (awsExports as any).aws_appsync_graphqlEndpoint,
  });
  
  const authLink = new ApolloLink((operation, forward) => {
    operation.setContext(({ headers = {} }) => ({
      headers: {
        ...headers,
        'x-api-key': (awsExports as any).aws_appsync_apiKey,
      },
    }));
    return forward(operation!);
  });
  
  export const client = new ApolloClient({
    link: authLink.concat(httpLink),
    cache: new InMemoryCache(),
  });
  