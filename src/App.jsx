import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { QueryClientProvider, QueryClient } from '@tanstack/react-query'
import Home from './components/Components/Home'
import RqUsers from './components/Components/RqUsers'
import Error from './components/Components/Error'
import IndividualUserDetails from './components/Components/IndividualUserDetails'

const queryClient = new QueryClient()
export default function App() {
  
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter basename="/Fetching-Users-Data">
          <Routes>
            <Route path="/" element={<Home />} />
            {/* <Route path='/users' element={ <Users/>} /> */}
            <Route path="/rqusers" element={<RqUsers />} />
            <Route path="*" element={<Error />} />
            <Route path="/rqusers/:id" element={<IndividualUserDetails />} />
          </Routes>
        </BrowserRouter>

        {/* <ReactQueryDevtools initialIsOpen={false}  position='bottom-right'/> */}
      </QueryClientProvider>
    </>
  );
}
