import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { QueryClientProvider, QueryClient } from '@tanstack/react-query'
// import {ReactQueryDevtools} from '@tanstack/react-query-devtools'
import Home from './components/Home'
// import Users from './components/Users'
import Rqusers from './components/RqUsers'
import Error from './components/Error'
import IndividualUserDetails from './components/IndividualUserDetails'


const queryClient = new QueryClient()
export default function App() {
  
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter basename="/Fetching-Users-Data">
          <Routes>
            <Route path="/" element={<Home />} />
            {/* <Route path='/users' element={ <Users/>} /> */}
            <Route path="/rqusers" element={<Rqusers />} />
            <Route path="*" element={<Error />} />
            <Route path="/rqusers/:id" element={<IndividualUserDetails />} />
          </Routes>
        </BrowserRouter>

        {/* <ReactQueryDevtools initialIsOpen={false}  position='bottom-right'/> */}
      </QueryClientProvider>
    </>
  );
}
