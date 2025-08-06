import React from 'react'
import DashboardLayout from '../../components/DashboardLayout'
import { AiOutlineDownload } from 'react-icons/ai'
import { Button, Card, Flex, HStack, Icon, Input, InputGroup, InputLeftElement, Tab, TabList, TabPanel, TabPanels, Tabs, Tag } from '@chakra-ui/react'
import TransactionTable from './components/TransactionTable'
import { BiSearch } from 'react-icons/bi'

const Transaction = () => {

  const tabs=[
    {
        name:'All',
        count:349 ,
    },
    {
      name:'Deposite',
      count:114 ,
  },
  {
    name:'Withdrawl',
    count:55 ,
},
{
  name:'Trade',
  count:50 ,
},
  ]


  return (
    <DashboardLayout title='Transaction'>
      <Flex justify='end' mt='3' mb='3'>
        <Button leftIcon={<Icon as={AiOutlineDownload} />}>Export CSV</Button>
     </Flex>
     <Card borderRadius='1rem'>
        <Tabs>
          <TabList pt='4' display='flex' w='full' justifyContent='space-between'>
            <HStack>
            {
              tabs.map((tab)=>(
              <Tab key={tab.name} display='flex' gap='2' pb='4' >
                {tab.name} {" "}
                 <Tag colorScheme='grey'  borderRadius='full'>{tab.count}</Tag>

              </Tab>
              ))
            }
            </HStack>
            


              <InputGroup maxW='200px'  pr='6'>
                <InputLeftElement pointerEvents='none'>
                  <Icon as={BiSearch} />
                </InputLeftElement>
                <Input type='tel' placeholder='search......' />
              </InputGroup>
          </TabList>


          
          <TabPanels>
            <TabPanel>
              <TransactionTable />
            </TabPanel>
            <TabPanel>
              <TransactionTable />
            </TabPanel>
            <TabPanel>
              <TransactionTable />
            </TabPanel>
            <TabPanel>
              <TransactionTable />
            </TabPanel>
          </TabPanels> 
        </Tabs>
      </Card>
        
      
    </DashboardLayout>
  )
}

export default Transaction
