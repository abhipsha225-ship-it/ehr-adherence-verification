'use strict';

const { Contract } = require('fabric-contract-api');

class MedicationContract extends Contract {

    async createPrescription(
        ctx,
        patientId,
        medicine,
        dosage,
        frequency,
        mealRequirement,
        tempMin,
        tempMax
    ) {

        const prescription = {
            patientId,
            medicine,
            dosage,
            frequency,
            mealRequirement,
            tempMin,
            tempMax,
            docType: 'prescription'
        };

        await ctx.stub.putState(
            patientId,
            Buffer.from(JSON.stringify(prescription))
        );

        return JSON.stringify(prescription);
    }

    async queryPatient(ctx, patientId) {

        const data = await ctx.stub.getState(patientId);

        if (!data || data.length === 0) {
            throw new Error(`Patient ${patientId} does not exist`);
        }

        return data.toString();
    }
}

module.exports = MedicationContract;