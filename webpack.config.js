import path from "path";

export default {
  entry: "./src/server.ts",
  target: "node",
  mode: "production",
  output: {
    path: path.resolve("./dist"),
    filename: "server.js",
    libraryTarget: "commonjs2",
  },
  resolve: {
    extensions: [".ts", ".js"],
  },
  module: {
    rules: [
      {
        test: /\.ts$/,
        use: "ts-loader",
        exclude: /node_modules/,
      },
    ],
  },
};
