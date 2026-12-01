import { useRoutes } from 'react-router-dom'
import MainLayout from '../layout/MainLayout'
import Home from '../pages/Home'
import ProductDetails from '../components/ProductDetails'
import LoginPage from '../pages/LoginPage'



function AppRoutes() {
    const routes=useRoutes([
{path:'/' , element:<MainLayout/> , children:[
    {index:true , element:<Home/>},
    {path:'productdetails/:details' , element:<ProductDetails/>},
    {path:'loginpage', element:<LoginPage/>}
]}
    ])
  return routes
}

export default AppRoutes
