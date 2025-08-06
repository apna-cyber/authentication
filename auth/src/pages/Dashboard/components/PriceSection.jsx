import React from 'react'
import { CustomCard } from '../../../chakra/CustomCard'
import { Button, Flex, HStack, Icon, Image, Stack, Tab, TabList, TabPanel, TabPanels, Tabs, Text } from '@chakra-ui/react'
import { BsArrowUpRight } from 'react-icons/bs'
import { AiFillPlusCircle, AiOutlineMinusCircle } from 'react-icons/ai'

const PriceSection = () => {

    const timestamps =['7:15 PM' ,'8:15 PM' ,'9:15 PM' ,'10:15 PM' ,'11:15 PM'];


  return (
    <CustomCard   >
        <Flex  justifyContent='space-between' align='start'>
        <Stack mb='-2'>
            <HStack color='black.80'  >
                <Text fontSize='sm' >wallet</Text>
            </HStack>
            <HStack spacing={2} flexDir={{base:'column',sm:'row'}} align={{base:'flex-start',sm:'center'}}>
                <HStack>
                    <Text textStyle='h5' fontWeight='medium'>22.39401000</Text>
                    <HStack fontWeight='medium' color='green.500'>
                        <Icon as={BsArrowUpRight} />
                        <Text fontSize='sm' >22%</Text>
                    </HStack>
                    
                </HStack>
            </HStack>
        </Stack>

        <HStack>
            <Button leftIcon={<Icon as={AiFillPlusCircle} />}>Buy</Button>
            <Button leftIcon={<Icon as={AiOutlineMinusCircle} />}>Sell</Button>
        </HStack>
        </Flex>
       

        <Tabs variant='soft-rounded' colorScheme='green'>
            <Flex justify='end' >
                <TabList bg='black.5' p='3px'>
                    {
                        ['1H', '1D', '1W', '1M' ].map((tab)=>(
                            <Tab key={tab}  _selected={{bg:'white' }} fontSize='sm' p='6px'borderRadius='4'>{tab}</Tab>
                        ))
                    }
                </TabList>
            </Flex>
            
            <TabPanels>
                <TabPanel>
                    <Image src='\graph.svg' width='100%' mt='20px' />
                    <HStack justify='space-between'>
                        {
                         timestamps.map((value)=>(
                         <Text key={value} fontSize='sm' color='black.80'>{value}</Text>
                        ))
                        }   
                    </HStack>
                </TabPanel>
                <TabPanel>
                    <p>two!</p>
                </TabPanel>
            </TabPanels>
        </Tabs>

       

    </CustomCard>
  )
}

export default PriceSection
