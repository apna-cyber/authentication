import { Box, Container, Flex, useDisclosure } from '@chakra-ui/react'
import React from 'react'
import Topnav from './Topnav'
import Sidenav from './Sidenav'
import SideDrawer from './SideDrawer'

const DashboardLayout = ({title , children}) => { 

  const {isOpen , onClose , onOpen} = useDisclosure() ;


  return (
    <Flex>
      <Box display={{base:"none",lg:"flex"}}>
      <Sidenav />
      </Box>
        
        <SideDrawer isOpen={isOpen} onClose={onClose} />
        <Box flexGrow={1}>
          <Topnav title={title} onOpen={onOpen} />
          <Container maxW='60rem'  mt='4' overflowX='hidden' overflowY='auto' h='84vh'   >{children}</Container>
        </Box>
    </Flex>
  )
}

export default DashboardLayout
