import { Box,  Heading, HStack, Icon, Menu, MenuButton, MenuItem, MenuList } from '@chakra-ui/react'
import { FaBars, FaCircleUser } from "react-icons/fa6";
import useAuth from '../hooks/useAuth';



const Topnav = ({title , onOpen}) => {
  const {logout} = useAuth()
  return (
    <Box px='3'bg ='white'>
      <HStack  maxW='60rem' h='16' justifyContent='space-between' mx='auto' >
        <Icon as={FaBars} onClick={onOpen} display={{base:'block',lg:'none'}} />
        <Heading fontWeight='medium' fontSize='28px'>{title}</Heading>

        <Menu>
          <MenuButton>
            <Icon as={FaCircleUser} fontSize='24px'/>
          </MenuButton>
          <MenuList>
            <MenuItem onClick={logout}>Logout</MenuItem>
            <MenuItem>support</MenuItem>
            <MenuItem>About</MenuItem>
            <MenuItem>Setting</MenuItem>
          </MenuList>
        </Menu>
      </HStack>
    </Box>
  )
}

export default Topnav
