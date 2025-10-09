import useApi, { SearchResult, SearchType } from '../hooks/useApi';
import { IonContent, IonHeader, IonPage, IonTitle, IonSearchbar, IonToolbar, IonItem, IonLabel, IonSelect, IonSelectOption, IonList, useIonAlert, useIonLoading, IonAvatar, IonImg, IonIcon } from '@ionic/react';
import { useEffect } from 'react';
import React, { useState } from 'react';
import {gameControllerOutline, tvOutline, videocamOutline} from 'ionicons/icons'


const Home: React.FC = () => {
const {searchData} = useApi()

const [searchTerm, setSearchTerm] = useState('')
const [type, setType] = useState<SearchType>(SearchType.all)
const [results, setResults] = useState<SearchResult[]>([])
const [presentAlert] = useIonAlert()
const [loading, dismiss] = useIonLoading()

useEffect(() => {
  if (searchTerm === '') {
    setResults([])
    return
  }
  const loadData = async () => {
    await loading()
    const result: any = await searchData(searchTerm, type)
    await dismiss()
    if (result?.Error) {
      presentAlert(result.Error)
    } else if (result?.Search) {
      setResults(result.Search)
    } else {
      setResults([])
    }
  }
  loadData()
}, [searchTerm, type])


  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color={'primary'}>
          <IonTitle>My Movie App</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        <IonSearchbar value={searchTerm} debounce={300} onIonChange={(e) => setSearchTerm(e.detail.value!)}></IonSearchbar>
        <IonItem>
          <IonLabel>Select Searchtype</IonLabel>
          <IonSelect value={type} onIonChange={(e) => setType(e.detail.value!)}>
            <IonSelectOption value={SearchType.all}>All</IonSelectOption>
            <IonSelectOption value={SearchType.movie}>Movie</IonSelectOption>
            <IonSelectOption value={SearchType.series}>Series</IonSelectOption>
            <IonSelectOption value={SearchType.episode}>Episode</IonSelectOption>
          </IonSelect>
        </IonItem>

        <IonList>
          {results.map((item: SearchResult) => (
            <IonItem button key={item.imdbID} routerLink={`/movies/${item.imdbID}`}>
              <IonAvatar slot= "start">
                <IonImg src={item.Poster}/>
              </IonAvatar>

              <IonLabel className="ion-test-wrap">{item.Title}</IonLabel>
              {item.Type === 'movie' && <IonIcon slot="end" icon={videocamOutline} />}
              {item.Type === 'series' && <IonIcon slot="end" icon={tvOutline} />}
              {item.Type === 'game' && <IonIcon slot="end" icon={gameControllerOutline} />}
            </IonItem>
          ))}
        </IonList>
          
      </IonContent>
    </IonPage>
  );
};

export default Home;
