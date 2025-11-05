package ifml.ui.generator.services;
import java.io.File;
import java.io.UnsupportedEncodingException;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.util.Scanner;

import org.eclipse.emf.ecore.EObject;

import IFML.Core.NavigationFlow;
import IFML.Core.PortDefinition;

public class PortDefinitionParser{
	public static NavigationFlow getNavFlowIn(PortDefinition pd) {
		ConsolePrinter.println("SERVICE1: "+ pd.getId());
		NavigationFlow nav = null;
		for(EObject e: pd.eContents()) {
			ConsolePrinter.println("from service:" + e.toString());
			if(e instanceof NavigationFlow) {
				nav = (NavigationFlow) e;
				return nav;
			}
		}
		return nav;	
	}
	
	public static String decodeValue(String value) {
        try {
            return URLDecoder.decode(value, StandardCharsets.UTF_8.toString());
        } catch (UnsupportedEncodingException ex) {
            throw new RuntimeException(ex.getCause());
        }
    }
	
	public static String getPortDefinitionId(String proxy, String name){
        try {
        	if(proxy.contains("eProxyURI:")){
	            String getProxyURI = proxy.split("eProxyURI: platform:/")[1].substring(0,proxy.split("eProxyURI: platform:/")[1].length()-1);
	            String[] files = getProxyURI.split("#");
	            String fileName = decodeValue(files[0].replaceAll("resource", ".."));
	            String keyword = name;
	            File f = new File(fileName);
	            Scanner reader = new Scanner(f);
	            while (reader.hasNextLine()) {
	                String data = reader.nextLine();
	                if (data.contains("PortDefinition") && data.contains("name=\""+keyword)){
	                	 String getId = data.split("id=\"")[1].split("\"")[0];
		                 return getId;
	                }
	            }
	            reader.close();
        	}
        } catch (Exception e) {
        	e.printStackTrace();
        	ConsolePrinter.println("error in SelectionName.java");
        	ConsolePrinter.println(e.toString());
            return "An error occurred.";
        }
        return "not found"; 
    }
	
}