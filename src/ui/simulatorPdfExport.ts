import {Platform} from 'react-native';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import {simulatorPrintHtml,type SimulatorReport} from './simulatorReport';

/** One export owner for the same printable A4 scenario/report on every platform.
 * Web uses the browser PDF-capable print dialog. Native generates a real PDF
 * locally and hands that file to the system share/save sheet.
 * The native print/sharing modules must be installed in a freshly built binary.
 */
export async function exportSimulatorPdf(report:SimulatorReport):Promise<void>{
 const html=simulatorPrintHtml(report);
 if(Platform.OS==='web'){
  if(typeof window==='undefined')throw new Error('PDF export is unavailable in this browser.');
  // Open synchronously within the user action. Do not await before opening:
  // delayed popups are blocked by browsers.
  const popup=window.open('','_blank');
  if(!popup)throw new Error('Allow pop-ups to export the Simulator PDF.');
  try{
   popup.document.write(html);
   popup.document.close();
   popup.focus();
   popup.print();
  }catch(error){
   popup.close();
   throw error;
  }
  return;
 }
 // No plain-text success fallback: this action promises an actual PDF.
 if(!await Sharing.isAvailableAsync()){
  throw new Error('PDF sharing is unavailable on this device.');
 }
 const file=await Print.printToFileAsync({html,width:595,height:842});
 if(!file.uri||file.numberOfPages<1){
  throw new Error('Could not generate the Simulator PDF.');
 }
 await Sharing.shareAsync(file.uri,{
  UTI:'com.adobe.pdf',mimeType:'application/pdf',
  dialogTitle:'Export fitmacros Simulator PDF'
 });
}
