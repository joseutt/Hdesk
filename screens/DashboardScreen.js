//DashboardScreen
import React, { useEffect, useState } from 'react'; 
import { View, Text, Dimensions, ScrollView } from 'react-native';
import { PieChart } from 'react-native-chart-kit';
import { Card } from 'react-native-paper';
import { useLanguage } from '../context/LanguageContext'; 
import { translations } from '../language/translations'; 
import { apiURL } from '../api/apiGlobal';

const screenWidth = Dimensions.get('window').width;

function DashboardScreen() {
  const { language } = useLanguage(); // Obtiene el idioma actual del contexto
  const texts = translations[language].dashboardScreen;
  const [ticketCountL, setTicketCountL] = useState(0); 
  const [ticketCountA, setTicketCountA] = useState(0);
  const [ticketCountC, setTicketCountC] = useState(0);
  const [ticketCountT, setTicketCountT] = useState(0);
  const [ticketCountP, setTicketCountP] = useState(0);

  //ticketCountL son los tikets de llegada  o que no han sido asigandos
  //ticketCountA son los tikets que estan en progreso o activos
  //ticketCountC son los tikets que ya estan cerrados
  //ticketCountP son los tikets que esta pendietes

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const response = await fetch(`${apiURL}/api/Solicitud`); 
        const json = await response.json();
        
        const filteredTicketsL = json.data.filter(ticket => ticket.estatus === 'L');
        setTicketCountL(filteredTicketsL.length);

        const filteredTicketsA = json.data.filter(ticket => ticket.estatus === 'A');
        setTicketCountA(filteredTicketsA.length);

        const filteredTicketsC = json.data.filter(ticket => ticket.estatus === 'C');
        setTicketCountC(filteredTicketsC.length);

        const filteredTicketsP = json.data.filter(ticket => ticket.estatus === 'P');
        setTicketCountP(filteredTicketsP.length);

        setTicketCountT(json.data.length);

      } catch (error) {
        console.error(error);
      }
    };

    fetchTickets();
  }, []);

  // Datos para los gráficos, actualizados con el idioma actual

  const ALL = [
    { name: texts.unassigned, population: ticketCountL, color: '#FF0000', legendFontColor: '#7F7F7F', legendFontSize: 15 },
    { name: texts.inProgress, population: ticketCountA, color: '#FFA500', legendFontColor: '#7F7F7F', legendFontSize: 15 },
    { name: texts.closed, population: ticketCountC, color: '#008000', legendFontColor: '#7F7F7F', legendFontSize: 15 },
    { name: texts.pending, population: ticketCountP, color: '#201411', legendFontColor: '#7F7F7F', legendFontSize: 15 },
  ];

  // const dataSinAsignar = [
  //   { name: texts.unassigned, population: ticketCountL, color: '#FF0000', legendFontColor: '#7F7F7F', legendFontSize: 15 },
  //   { name: texts.others, population: ticketCountT, color: '#F3F2EB', legendFontColor: '#7F7F7F', legendFontSize: 15 },
  // ];

  // const dataEnProgreso = [
  //   { name: texts.inProgress, population: ticketCountA, color: '#FFA500', legendFontColor: '#7F7F7F', legendFontSize: 15 },
  //   { name: texts.others, population: ticketCountT, color: '#F3F2EB', legendFontColor: '#7F7F7F', legendFontSize: 15 },
  // ];

  // const dataCerradas = [
  //   { name: texts.closed, population: ticketCountF, color: '#008000', legendFontColor: '#7F7F7F', legendFontSize: 15 },
  //   { name: texts.others, population: ticketCountT, color: '#F3F2EB', legendFontColor: '#7F7F7F', legendFontSize: 15 },
  // ];

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#fff', padding: 16 }}>
      {/* Card for "Sin Asignar" */}
      <Card style={{ marginBottom: 20 }}>
        <Card.Title title={texts.All} />
        <Card.Content>
          <PieChart
            data={ALL}
            width={screenWidth - 35}
            height={200}
            chartConfig={{
              backgroundColor: '#ffffff',
              backgroundGradientFrom: '#ffffff',
              backgroundGradientTo: '#ffffff',
              color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
              labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
            }}
            accessor={'population'}
            backgroundColor={'transparent'}
            paddingLeft={'15'}
            absolute
          />
        </Card.Content>
      </Card>

      {/* <Card style={{ marginBottom: 20 }}>
        <Card.Title title={texts.unassignedRequestsTitle} />
        <Card.Content>
          <PieChart
            data={dataSinAsignar}
            width={screenWidth - 35}
            height={200}
            chartConfig={{
              backgroundColor: '#ffffff',
              backgroundGradientFrom: '#ffffff',
              backgroundGradientTo: '#ffffff',
              color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
              labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
            }}
            accessor={'population'}
            backgroundColor={'transparent'}
            paddingLeft={'15'}
            absolute
          />
        </Card.Content>
      </Card> */}

      {/* Card for "En Progreso" */}
      {/* <Card style={{ marginBottom: 20 }}>
        <Card.Title title={texts.inProgressRequestsTitle} />
        <Card.Content>
          <PieChart
            data={dataEnProgreso}
            width={screenWidth - 32}
            height={200}
            chartConfig={{
              backgroundColor: '#ffffff',
              backgroundGradientFrom: '#ffffff',
              backgroundGradientTo: '#ffffff',
              color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
              labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
            }}
            accessor={'population'}
            backgroundColor={'transparent'}
            paddingLeft={'15'}
            absolute
          />
        </Card.Content>
      </Card> */}

      {/* Card for "Cerradas" */}
      {/* <Card>
        <Card.Title title={texts.closedRequestsTitle} />
        <Card.Content>
          <PieChart
            data={dataCerradas}
            width={screenWidth - 32}
            height={200}
            chartConfig={{
              backgroundColor: '#ffffff',
              backgroundGradientFrom: '#ffffff',
              backgroundGradientTo: '#ffffff',
              color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
              labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
            }}
            accessor={'population'}
            backgroundColor={'transparent'}
            paddingLeft={'15'}
            absolute
          />
        </Card.Content>
      </Card> */}
    </ScrollView>
  );
}

export default DashboardScreen;