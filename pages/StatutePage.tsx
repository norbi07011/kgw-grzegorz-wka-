

import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const StatutePage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="bg-white py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto prose lg:prose-lg prose-headings:font-serif prose-h3:mt-8 prose-h3:mb-4 prose-li:my-1">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-12 !font-serif">{t.nav.statute}</h1>

          <h2 className="text-center">Statut Koła Gospodyń Wiejskich w Grzegorzówce (zaktualizowany)</h2>

          <h3>§ 1.</h3>
          <ol>
              <li>Koło Gospodyń Wiejskich w Grzegorzówce (dalej także: „Koło”) jest dobrowolną, niezależną od administracji rządowej i jednostek samorządu terytorialnego, samorządną, społeczną organizacją mieszkańców wsi, wspierającą rozwój przedsiębiorczości na wsi i aktywnie działającą na rzecz środowisk wiejskich.</li>
              <li>Siedzibą Koła jest Grzegorzówka.</li>
              <li>Koło może prowadzić działalność także poza swoją siedzibą, w tym na terytorium Rzeczypospolitej Polskiej oraz poza jej granicami.</li>
              <li>Koło może zrzeszać się z innymi kołami gospodyń wiejskich i tworzyć związki kół gospodyń wiejskich.</li>
              <li>Koło może posługiwać się nazwą Koła Gospodyń Wiejskich w Grzegorzówce.</li>
          </ol>

          <h3>§ 2.</h3>
          <p>Celem Koła jest:</p>
          <ol>
              <li>prowadzenie działalności społeczno-wychowawczej i oświatowo-kulturalnej w środowiskach wiejskich;</li>
              <li>prowadzenie działalności na rzecz wszechstronnego rozwoju obszarów wiejskich;</li>
              <li>wspieranie rozwoju przedsiębiorczości kobiet;</li>
              <li>inicjowanie i prowadzenie działań na rzecz poprawy warunków życia i pracy kobiet na wsi;</li>
              <li>upowszechnianie i rozwój form współdziałania, gospodarowania i racjonalnych metod prowadzenia gospodarstw domowych;</li>
              <li>reprezentowanie interesów środowiska kobiet wiejskich wobec organów administracji publicznej;</li>
              <li>rozwój kultury ludowej, w tym w szczególności kultury lokalnej i regionalnej;</li>
              <li>wykonywanie innych zadań związanych ze wspieraniem rozwoju przedsiębiorczości na wsi i podejmowaniem działań na rzecz środowisk wiejskich.</li>
              <li>dobroczynność i przeciwdziałanie wykluczenia osób starszych i samotnych.</li>
          </ol>

          <h3>§ 3.</h3>
          <ol>
              <li>Koło realizuje swoje cele ze środków pochodzących ze składek członkowskich, dotacji z budżetu państwa lub jednostek samorządu terytorialnego, subwencji, darowizn, spadków, zapisów, dochodów z własnej działalności, dochodów z majątku koła oraz z ofiarności publicznej.</li>
              <li>Koło może prowadzić działalność zarobkową i uzyskiwać przychody z tytułu:</li>
              <ol className="list-[lower-alpha] pl-6">
                  <li>sprzedaży wyrobów sztuki ludowej, w tym rękodzieła i rzemiosła ludowego i artystycznego, lub żywności regionalnej;</li>
                  <li>sprzedaży, najmu lub dzierżawy składników majątkowych;</li>
                  <li>tytułu odsetek od środków pieniężnych na rachunkach bankowych lub rachunkach w spółdzielczych kasach oszczędnościowo-kredytowych, prowadzonych w związku z wykonywaną działalnością, w tym także odsetek od lokat terminowych oraz innych form oszczędzania, przechowywania lub inwestowania tworzonych na tych rachunkach.</li>
              </ol>
          </ol>

          <h3>§ 4.</h3>
          <ol>
              <li>Członkami Koła mogą być osoby stale zamieszkujące w gminie Hyżne, Chmielnik, które ukończyły 18 lat, jeśli zadeklarują czynny udział w realizacji celów Koła.</li>
              <li>Za zgodą rodziców lub opiekunów ustawowych w działalności koła mogą brać także osoby, które ukończyły lat 13. Osoby te mogą również tworzyć młodzieżowe i dziecięce organizacje wspomagające realizację celów Koła.</li>
              <li>Przyjęcie w poczet członków Koła następuje po złożeniu deklaracji członkowskiej oraz podjęciu uchwały Zarządu Koła.</li>
              <li>Członkostwo w Kole ustaje wskutek:</li>
                <ol className="list-[lower-alpha] pl-6">
                    <li>śmierci członka;</li>
                    <li>wystąpienia z Koła;</li>
                    <li>wykluczenia członka Koła.</li>
                </ol>
              <li>Każdy członek Koła ma prawo do:</li>
                <ol className="list-[lower-alpha] pl-6">
                    <li>udziału w pracach Koła;</li>
                    <li>czynnego i biernego udziału w wyborach do organów Koła;</li>
                    <li>uczestnictwa w obradach kolegialnych organów Koła, w skład których wchodzi dany członek.</li>
                </ol>
              <li>Każdy członek Koła ma obowiązek:</li>
                <ol className="list-[lower-alpha] pl-6">
                    <li>udziału w pracach Koła;</li>
                    <li>uiszczania składki członkowskiej, w wysokości i terminach określonych uchwałą Zebrania Członków;</li>
                    <li>przestrzegania niniejszego statutu oraz uchwał organów Koła;</li>
                    <li>dbania o mienie Koła.</li>
                </ol>
          </ol>

          <h3>§ 5.</h3>
          <p>Zebranie Członków Koła może ustanowić obowiązek ponoszenia przez członków Koła składki członkowskiej. Uchwała powinna określać wysokość składki oraz termin jej uiszczania.</p>
          
          <h3>§ 6.</h3>
          <p>Organy Koła są:</p>
          <ol>
              <li>Zebranie Członków;</li>
              <li>Zarząd Koła.</li>
          </ol>

          <h3>§ 7.</h3>
          <ol>
              <li>Zebranie Członków może powołać Komisję Rewizyjną.</li>
              <li>Uchwały kolegialnych organów Koła odbywają się w głosowaniu jawnym i zapadają zwykłą większością głosów. Na wniosek każdego członka organu zarządza się głosowanie tajne.</li>
          </ol>
          
          <h3>§ 8.</h3>
          <ol>
              <li>Zebranie Członków Koła jest najwyższą władzą Koła.</li>
              <li>W skład Zebrania Członków Koła wchodzą wszyscy członkowie Koła, których nie zawieszono w prawach członka.</li>
              <li>Do właściwości Zebrania Członków Koła należą:</li>
              <ol className="list-[lower-alpha] pl-6">
                  <li>rozpatrywania i zatwierdzania sprawozdań Zarządu Koła;</li>
                  <li>wysłuchanie sprawozdania Komisji Rewizyjnej, jeżeli została powołana;</li>
                  <li>udzielanie absolutorium Zarządowi Koła;</li>
                  <li>uchwalanie kierunków działalności, programu działania i budżetu Koła;</li>
                  <li>wybór i odwoływanie Zarządu Koła i Komisji Rewizyjnej;</li>
                  <li>uchwalenie statutu Koła lub jego zmiany;</li>
                  <li>ustalanie wysokości i terminów uiszczania składki członkowskiej;</li>
                  <li>podejmowanie uchwał w sprawach majątkowych przekraczających zakres zwykłego zarządu, w szczególności nabycia i zbycia nieruchomości lub innej wyodrębnionej jednostki organizacyjnej oraz ich obciążenia;</li>
                  <li>rozpatrywanie odwołań od decyzji Zarządu Koła oraz innych spraw i wniosków zgłaszanych przez członków Koła;</li>
                  <li>podjęcie uchwały o zgodzie na zrzeszenie się w związek kół gospodyń wiejskich oraz w innych organizacjach społecznych lub gospodarczych;</li>
                  <li>podjęcie uchwały o wystąpieniu ze związku kół gospodyń wiejskich lub z innych organizacji społecznych lub gospodarczych;</li>
                  <li>podejmowanie uchwał w sprawie podziału zysku netto lub sposobu pokrycia strat netto z prowadzonej przez koło działalności, w tym działalności zarobkowej;</li>
                  <li>oznaczanie maksymalnej wysokości jednorazowego zobowiązania oraz najwyższej sumy zobowiązań, jaką Koło może zaciągnąć;</li>
                  <li>podejmowanie uchwał w sprawie połączenia się, podziału oraz likwidacji Koła;</li>
                  <li>bieżący nadzór i kontrola działalności Koła.</li>
              </ol>
          </ol>
          
          <h3>§ 9.</h3>
          <ol>
              <li>Zwyczajne Zebranie Członków Koła zwołuje Zarząd Koła co najmniej raz w roku, nie później niż do dnia 30 czerwca każdego roku kalendarzowego.</li>
              <li>Nadzwyczajne Zebranie Członków Koła zwołuje Zarząd Koła:</li>
              <ol className="list-[lower-alpha] pl-6">
                  <li>z własnej inicjatywy;</li>
                  <li>na wniosek co najmniej trzech Członków Koła;</li>
                  <li>na wniosek Komisji Rewizyjnej.</li>
              </ol>
              <li>O zebraniu Zarząd Koła zawiadamia członków Koła najpóźniej na 14 dni przed terminem zebrania, przesyłając im proponowany porządek obrad. Jeżeli zebranie zwołane jest na wniosek, termin powinien zostać wyznaczony na dzień przypadający najpóźniej w ciągu trzech tygodni od daty wpłynięcia wniosku.</li>
              <li>Dla ważności uchwał Zebrania konieczny jest udział co najmniej 1/2 członków Koła.</li>
              <li>W razie nieodbycia się Zebrania w pierwszym terminie z powodu braku wymaganej liczby członków, Zarząd zwołuje ponowne Zebranie według tego samego porządku obrad. Zebranie zwołane w drugim terminie podejmuje uchwały bez względu na liczbę obecnych członków, z wyjątkiem uchwał w sprawach nabycia i zbycia nieruchomości, rozwiązania Koła i zmian w statucie.</li>
          </ol>
          
          <h3>§ 10.</h3>
          <ol>
              <li>W skład Zarządu Koła wchodzi pięć osób wybieranych przez Zebranie Członków na 3-letnią kadencję.</li>
              <li>Zarząd Koła wybiera spośród siebie Przewodniczącego Zarządu. Zarząd Koła może też powołać pozostałych swoich członków na inne funkcje w Zarządzie. W każdym czasie Zarząd Koła może odwołać Przewodniczącego Zarządu lub osobę sprawującą inną funkcję w Zarządzie Koła.</li>
              <li>W każdym czasie przed upływem kadencji członek Zarządu Koła może zostać odwołany ze składu Zarządu Koła przez Zebranie Członków.</li>
          </ol>
          
          <h3>§ 11.</h3>
          <p>Do zadań Zarządu Koła należą wszystkie sprawy niezastrzeżone dla innych organów Koła, w szczególności:</p>
          <ol>
              <li>reprezentacja Koła na zewnątrz;</li>
              <li>realizowanie celów i zadań Koła;</li>
              <li>zwoływanie Zebrania Członków Koła;</li>
              <li>składanie corocznych sprawozdań merytorycznych i finansowych Zebraniu Członków Koła;</li>
              <li>przyjmowanie w poczet członków Koła;</li>
              <li>dbanie o terminowość wpłat składek członkowskich;</li>
              <li>prowadzenie listy członków Koła;</li>
              <li>zawieszanie w prawach członka Koła;</li>
              <li>wykluczanie z Koła;</li>
              <li>zaciąganie w imieniu Koła bez zgody Zebrania Członków Koła zobowiązań do wysokości 10 000 zł lub innej wysokości określonej przez Zebranie Członków Koła;</li>
              <li>zaciąganie w imieniu Koła za zgodą Zebrania Członków Koła innych zobowiązań;</li>
              <li>dysponowanie majątkiem Koła.</li>
          </ol>
          
          <h3>§ 12.</h3>
          <ol>
              <li>Uchwały Zarządu Koła są ostateczne, o ile nie przysługuje od nich odwołanie do Zebrania Członków Koła.</li>
              <li>Odwołanie od uchwały Zarządu Koła zainteresowany członek Koła może wnieść najpóźniej na najbliższym Zebraniu Członków Koła. Do czasu rozpatrzenia odwołania uchwała Zarządu Koła nie wywiera skutków. Uchwała Zebrania Członków Koła jest ostateczna.</li>
          </ol>

          <h3>§ 13.</h3>
          <ol>
              <li>Członek Koła może zostać zawieszony w prawach członka, jeżeli:</li>
              <ol className="list-[lower-alpha] pl-6">
                  <li>zalega z płatnością składek członkowskich za co najmniej dwa pełne okresy;</li>
                  <li>nie przestrzega postanowień statutu lub uchwał władz Koła;</li>
                  <li>nie bierze udziału w pracach Koła.</li>
              </ol>
              <li>Członek Koła może zostać wykluczony, jeżeli pomimo zawieszenia go w prawach członka i wezwania przez Zarząd Koła do realizacji obowiązków, w dalszym ciągu ich nie wykonuje – w terminie miesiąca od dnia wezwania.</li>
          </ol>
          
          <h3>§ 14.</h3>
          <p>Koło reprezentuje na zewnątrz co najmniej dwóch członków Zarządu.</p>
          
          <h3>§ 15.</h3>
          <ol>
              <li>Zysk netto z działalności zarobkowej Koła może zostać przeznaczony:</li>
              <ol className="list-[lower-alpha] pl-6">
                  <li>na cele statutowe Koła;</li>
                  <li>na tworzenie kapitałów własnych Koła.</li>
              </ol>
              <li>Strata netto może zostać pokryta z kapitałów własnych Koła.</li>
              <li>Uchwałę w przedmiocie podziału zysku netto lub pokrycia straty netto podejmuje Zebranie Członków Koła.</li>
          </ol>

          <h3>§ 16.</h3>
          <ol>
              <li>Koło może zostać zlikwidowane uchwałą Zebrania Członków Koła.</li>
              <li>W razie podjęcia uchwały o likwidacji Koła, Zebranie Członków Koła wyznacza likwidatora Koła lub powierza tę funkcję jednemu z członków Zarządu Koła.</li>
              <li>Majątek pozostały po likwidacji Koła staje się własnością Członków Koła w dniu likwidacji.</li>
          </ol>

          <div className="mt-12 pt-8 border-t text-right not-prose">
              <p className="italic">Przyjęto dnia 01.07.2025</p>
              <div className="mt-8 text-sm">
                  <p className="font-semibold">KOŁO GOSPODYŃ WIEJSKICH</p>
                  <p className="font-semibold">w Grzegorzówce</p>
                  <p>NIP: 813 382 09 01</p>
                  <p>REGON: 384073100</p>
              </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatutePage;