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

    async recordPillAccess(
        ctx,
        patientId,
        timestamp,
        temperature,
        humidity
    ) {

        const accessId = patientId + "_ACCESS";

        const access = {
            patientId,
            timestamp,
            temperature,
            humidity,
            docType: 'pillAccess'
        };

        await ctx.stub.putState(
            accessId,
            Buffer.from(JSON.stringify(access))
        );

        return JSON.stringify(access);
    }

    async storeAdherence(
        ctx,
        patientId,
        mealTime,
        pillTime,
        status
    ) {

        const adherenceId = patientId + "_ADHERENCE";

        const adherence = {
            patientId,
            mealTime,
            pillTime,
            status,
            docType: 'adherence'
        };

        await ctx.stub.putState(
            adherenceId,
            Buffer.from(JSON.stringify(adherence))
        );

        return JSON.stringify(adherence);
    }
}

module.exports = MedicationContract;