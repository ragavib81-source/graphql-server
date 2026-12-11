const { ApolloServer, gql } = require("apollo-server");

const typeDefs = gql`
  type Query {
    hello: String
  }
`;

const resolvers = {
  Query: {
    hello: () => "Hello GraphQL!"
  }
};

const server = new ApolloServer({
  typeDefs,
  resolvers
});

server.listen({
  host: "0.0.0.0",
  port: 4000
}).then(({ url }) => {
  console.log(`Server ready at ${url}`);
});