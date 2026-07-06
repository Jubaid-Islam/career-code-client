import useAxiosSecure from "../hooks/useAxiosSecure";


const useApplicationApi = () => {
    const axiosSrcure = useAxiosSecure()
    const myApplicationsPromise = (email) => {
        return axiosSrcure.get (`/applications?email=${email}`)
        .then (res => res.data)
    }
    return{
        myApplicationsPromise
    }
};

export default useApplicationApi;