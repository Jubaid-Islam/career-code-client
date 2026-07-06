import React from 'react';
import useAxiosSecure from '../hooks/useAxiosSecure';

const useJobApi = () => {
    const axiosSrcure = useAxiosSecure()

    const jobsCreatedByPromise = email => {
        return axiosSrcure.get(`/jobs/applications?email=${email}`)
        .then(res => res.data)
    }

    return {
        jobsCreatedByPromise
    }
};

export default useJobApi;