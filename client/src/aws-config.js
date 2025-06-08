// client/src/aws-config.js

const awsConfig= {
    region: "ap-southeast-2",              // ← replace with your AWS region
    userPoolId: "<YOUR_COGNITO_USER_POOL_ID>",             // e.g. ap-southeast-2_ABCDEFGHI
    userPoolWebClientId: "<YOUR_COGNITO_APP_CLIENT_ID>",   // e.g. 1h2g3k4l5m6n7o8p9q0
    apiBaseUrl: "https://<YOUR-API-ID>.execute-api.ap-southeast-2.amazonaws.com/dev",
    s3BucketName: "<YOUR_S3_BUCKET_NAME>"  // e.g. birdtag-bucket
  };
  export default awsConfig;