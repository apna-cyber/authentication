import { Box, Heading, HStack, Icon, Stack, Text } from '@chakra-ui/react'
import { RxDashboard } from "react-icons/rx";
import{BsArrowDownUp} from 'react-icons/bs' ;
import{BiSupport} from 'react-icons/bi' ;

import React from 'react'
import { Link, useLocation } from 'react-router-dom';

const Sidenav = () => {

    const location = useLocation() ;
    /*console.log(location) ;*/

    const isActiveLink =(link)=>{
        return location.pathname==link;
    };


    const navLinks = [
        {
            icon:RxDashboard,
            text:'Dashboard',
            link:'/',
        },
        {
            icon:BsArrowDownUp,
            text:'Transaction',
            link:'/transaction',
        },

    ]
  return (
    <Stack boxShadow={{base:'none', lg:'lg'}} w={{base:'full', lg:'16rem'}} h='100vh' justifyContent='space-between' bg='white'  >
        <Box>
        <Heading as='h1' textAlign='center' fontSize='20px' pt='3.5rem'>@DOSOMECODING</Heading>
        <Box mt='6' mx='3'>
        {navLinks.map((nav)=>(
            <Link to={nav.link} key={nav.text}>
                <HStack  px='4' py='3'borderRadius='10px'  
                bg={isActiveLink(nav.link)? '#f3f3f7' : 'transparent'}
                color ={isActiveLink(nav.link)? '#171717' : '#797e82'}
            _hover={{
                bg:'#f3f3f7',
                color:'#171717'
            }}>
                <Icon as={nav.icon} />
                <Text fontSize='14px' fontWeight='medium'>{nav.text}</Text>
            </HStack>
            </Link>
            
        ))}
        </Box>
        </Box>


        <Box mt='6' mx='3'>
            <Link to='/support'>
            <HStack  px='4' py='3'borderRadius='10px'
                bg={isActiveLink('/support')? '#f3f3f7' : 'transparent'}
                color ={isActiveLink('/support')? '#171717' : '#797e82'}
            _hover={{
                bg:'#f3f3f7',
                color:'#171717'
            }}>
                <Icon as={BiSupport} />
                <Text fontSize='14px' fontWeight=''>Support</Text>
            </HStack>
            </Link>
        
        </Box>
    </Stack>
  )
}

export default Sidenav
