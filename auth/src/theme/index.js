import { extendTheme, withDefaultColorScheme } from "@chakra-ui/react";


export const theme =extendTheme({

  colors: {
    purple:{
      500:'#5f00d9',
    },
    p: {
        purple:'#5f00d9' ,
        black:'#171717' ,
    },
    black: {
      5: '#f3f3f7' ,
      10:'#eeeef4' ,
      20:'#d8dde2',
      40:'#babac4',
      60:'#797e82',
      80:'#535d66',
    }
  },

    fonts: {
        heading : 'Ubuntu',
        body : 'Ubuntu',
    },

    textStyles: {
      h1:{
        fontSize:{
          base:'30px',
          md:'32px'
        },
        color: 'p.black',
        LineHeight :{
          base:'34px',
          md:'36px',
        },
      },

      h2:{
        fontSize:{
          base:'24px',
          md:'28px'
        },
        color: 'p.black',
        LineHeight :{
          base:'28px',
          md:'32px',
        },
      },

      h3:{
        fontSize:{
          base:'22px',
          md:'24px',
          xl:'32px',
        },
        color: 'p.black',
        LineHeight :{
          base:'26px',
          md:'28px',
          xl:'36px',
        },
      },

      h4:{
        fontSize:{
          base:'30px',
          md:'32px'
        },
        color: 'p.black',
        LineHeight :{
          base:'34px',
          md:'36px',
        },
      },

      h5:{
        fontSize:{
          base:'18px',
          md:'20px'
        },
        color: 'p.black',
        LineHeight :{
          base:'22px',
          md:'24px',
        },
      },
      h6:{
        fontSize:{
          base:'16px',
          md:'18px'
        },
        color: 'p.black',
        LineHeight :{
          base:'20px',
          md:'22px',
        },
      },
      p2:{
        fontSize:{
          base:'14px',
        },
        color: 'p.black',
        LineHeight :{base:'18px'},
      },
      p3:{
        fontSize:{
          base:'12px',
        },
        color: 'p.black',
        LineHeight :{base:'14px'},
      },

    },

    fontSizes: {
      xs: "12px",
      sm: "14px",
      base: { base: "16px", md: "18px" },
      lg: { base: "18px", md: "20px" },
      xl: { base: "20px", md: "22px" },
      "2xl": { base: "22px", md: "24px" },
      "3xl": { base: "24px", md: "28px" },
      "4xl": { base: "30px", md: "32px" },
    },

    styles: {
        global: {
          // styles for the `body`
          body: {
            bg: '#f3f3f7',
            
          },
          
        },
      },

      Components: {
        Button:{
          baseStyle:{
            fontWeight:'bold',
            borderRadius:'10px',
          },
        },

        FormLabel: {
          baseStyle: {
            fontSize: "sm",
          },
        },

        Input: {
          variants: {
            outline: {
              field: {
                h: "38px",
                borderRadius: "8px",
                bg:'green',
                pb: "0",
                _focus: {
                  boxShadow: "0 0 0 1px #171717",
                },
              },
            },
          },
        },

        Textarea: {
          variants: {
            outline: {
              h: "38px",
              borderRadius: "8px",
              fontSize: "sm",
  
              _focus: {
                boxShadow: "0 0 0 1px #171717",
              },
            },
          },
        },
      },
},withDefaultColorScheme({ colorScheme: 'purple' }),);