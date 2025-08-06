
import { Grid, GridItem, } from '@chakra-ui/react'
import DashboardLayout from '../../components/DashboardLayout'
import PortfolioSection from './components/PortfolioSection'
import PriceSection from './components/PriceSection'
import Transactions from './components/Transactions'
import InfoCard from './components/InfoCard'
import { useQuery } from '@tanstack/react-query'
import { fetchExample } from '../../api/Query/exampleQuery'
import { useContext } from 'react'
import { AuthContext } from '../../provider/AuthProvider'




const Dashboard = () => {

const {name} = useContext(AuthContext) ;
console.log(name)

  const exampleQuery = useQuery({
    queryKey : ["example"] ,
    queryFn : fetchExample
  });

  if(exampleQuery.isLoading) return <div>Loading</div>
    
  


  return (
    <div >
      <DashboardLayout title='Dashboard' >
        <Grid gridTemplateColumns={{base:'repeat(1,1fr)',xl:'repeat(2,1fr)' }} gap='4' >
          <GridItem  colSpan={{base:'1', xl:'2'}}>
            <PortfolioSection />
          </GridItem>
          <GridItem colSpan={1}>
           <PriceSection />
          </GridItem>
          <GridItem colSpan={1}>
           <Transactions />
          </GridItem>
          <GridItem colSpan={1} >
           <InfoCard imgUrl='/dot_bg.svg' text='Learns more about Loans keep your Bitcoin, access its value without selling it ' tagText='Loan' inverted={false} />
          </GridItem>
          <GridItem colSpan={1} >
           <InfoCard imgUrl='/grid_bg.svg' text='Learn more about our real estate, mortgage, and  corporate account services ' tagText='Contect-Us' inverted={true} />
          </GridItem>
        </Grid>
        
        
      </DashboardLayout>
      
    </div>
  )
}

export default Dashboard
