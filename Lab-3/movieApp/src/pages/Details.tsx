import { IonBackButton, IonButtons, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, IonContent, IonHeader, IonIcon, IonImg, IonItem, IonLabel, IonPage, IonTitle, IonToolbar, useIonViewWillEnter, IonCard, IonModal, IonFooter, IonButton } from '@ionic/react';
import React, { useState } from 'react';
import { RouteComponentProps } from 'react-router'
import useApi, { DetailsResult } from '../hooks/useApi';
import { starHalfOutline } from 'ionicons/icons';

interface DetailsPageProps 
  extends RouteComponentProps<{
    id: string
  }> {}

const Details: React.FC<DetailsPageProps> = ({ match }) => {
    const { getDetails } = useApi();
    const [information, setInformation] = useState<DetailsResult | null>(null);

    useIonViewWillEnter(async () => {
        const id: string = match.params.id
        const data = await getDetails(id);
        setInformation(data)
        console.log("🚀~ file: Details.tsx:15 ~ useIonViewWillEnter ~ data", data)
    })

    return (
        <IonPage>
            <IonHeader>
                <IonToolbar>
                    <IonButtons slot="start">
                       <IonBackButton defaultHref="/movies"></IonBackButton>
                    </IonButtons>   
                    <IonTitle>{information?.Genre}</IonTitle>
                </IonToolbar>
            </IonHeader>
            <IonContent>

                {information && (
                <IonCard>
                    <IonCardHeader>
                     <IonCardTitle>{information.Title}</IonCardTitle>
                        <IonCardSubtitle>{information.Year}</IonCardSubtitle>
                    </IonCardHeader>

                <IonCardContent className="ion-text-center">
                 <IonImg src={information.Poster} />

                 <IonItem lines="none">
                    <IonIcon icon={starHalfOutline} slot="start" color="warning" />
                 <IonLabel>{information.imdbRating}</IonLabel>
                 </IonItem>
                </IonCardContent>
            </IonCard>

                )}        

                <IonModal trigger="open-modal" initialBreakpoint={0.25} breakpoints={[0, 0.25, 0.5, .75]}>
                    <IonContent className='ion-padding'>
                       Hello Modal 
                    </IonContent>


                </IonModal>
            </IonContent>

            <IonFooter>
                <IonButton expand='full' id='open-modal'>
                    Show more
                </IonButton>
            </IonFooter>
    </IonPage>
    )
}

export default Details