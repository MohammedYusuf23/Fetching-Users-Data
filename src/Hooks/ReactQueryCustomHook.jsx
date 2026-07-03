import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

// All Users
const fetchUsers = async () => {
  return axios.get(`https://jsonplaceholder.typicode.com/users`).then((res) => res.data);
};

export const useCustomHookFetchUsers = () => {
  return useQuery({
    queryKey: ['users'],
    queryFn: fetchUsers,
  });
};

// Single User
const fetchSingleUser = async (id) => {
  return axios
    .get(`https://jsonplaceholder.typicode.com/users/${id}`)
    .then((res) => res.data);
};

export const useCustomHookFetchSingleUser = (id) => {
  return useQuery({
    queryKey: ['User', id],
    queryFn: () => fetchSingleUser(id),
  });
};
