const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const {
    connect,
    signers,
    hash,
} = require('@hyperledger/fabric-gateway');

const grpc = require('@grpc/grpc-js');

async function main() {

    const cryptoPath = path.resolve(
        __dirname,
        '../fabric-samples/test-network/organizations/peerOrganizations/org1.example.com'
    );

    const certPath = path.join(
        cryptoPath,
        'users/Admin@org1.example.com/msp/signcerts/cert.pem'
    );

    const keyDir = path.join(
        cryptoPath,
        'users/Admin@org1.example.com/msp/keystore'
    );

    const keyPath = path.join(
        keyDir,
        fs.readdirSync(keyDir)[0]
    );

    const tlsCertPath = path.join(
        cryptoPath,
        'peers/peer0.org1.example.com/tls/tlscacerts/tls-localhost-7054-ca-org1.pem'
    );

    const client = new grpc.Client(
        'localhost:7051',
        grpc.credentials.createSsl(
            fs.readFileSync(tlsCertPath)
        )
    );

    const identity = {
        mspId: 'Org1MSP',
        credentials: fs.readFileSync(certPath)
    };

    const signer = signers.newPrivateKeySigner(
        crypto.createPrivateKey(
            fs.readFileSync(keyPath)
        )
    );

    const gateway = connect({
        client,
        identity,
        signer,
        hash: hash.sha256
    });

    const network = gateway.getNetwork('mychannel');

    const contract = network.getContract('medication');

    const result = await contract.evaluateTransaction(
    'queryPatient',
    'P001'
);

console.log(Buffer.from(result).toString());

}

main().catch(console.error);