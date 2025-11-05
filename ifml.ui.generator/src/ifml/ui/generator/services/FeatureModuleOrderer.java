package ifml.ui.generator.services;

import java.io.InputStream;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Scanner;
import java.util.stream.Collectors;

import org.eclipse.core.resources.IFile;
import org.eclipse.core.resources.IWorkspaceRoot;
import org.eclipse.core.resources.ResourcesPlugin;
import org.eclipse.core.runtime.IPath;
import org.eclipse.core.runtime.Path;
import org.eclipse.emf.common.util.URI;

import IFML.Core.InteractionFlowModel;
import IFML.Core.InteractionFlowModelElement;
import IFML.Core.NamedElement;

public class FeatureModuleOrderer {
	private static String JSON_FILE_NAME = "feature_module_order.json";
	private static String currentFeature;
	private static String currentPage;
	private static Map<String, List<String>> featureModuleOrderMap = new HashMap<>();

	public FeatureModuleOrderer(URI modelURI) {
		try {
			String modelPathStr = modelURI.toPlatformString(true);
			IPath modelDirPath = new Path(modelPathStr).removeLastSegments(1);
			IPath jsonPath = modelDirPath.append(JSON_FILE_NAME);
			IWorkspaceRoot root = ResourcesPlugin.getWorkspace().getRoot();
			IFile jsonFile = root.getFile(jsonPath);
			if (jsonFile.exists()) {
				loadFeatureModuleOrder(jsonFile);
			}
		} catch (Exception e) {
    		ConsolePrinter.println("FeatureModuleOrderer error: " + e.toString());
		}
	}
	
    private static void parseJson(String json) {
    	json = json.replaceAll("[\\n\\r\\t{}\"]", "").trim();
        String[] entries = json.split("],");

        for (String entry : entries) {
            String[] entryParts = entry.split(":");
            if (entryParts.length != 2) {
            	continue;
            }

            String feature = entryParts[0].trim();
            String moduleNamesStr = entryParts[1].replace("[", "").trim();

            List<String> moduleNames = new ArrayList<>();
            for (String moduleName : moduleNamesStr.split(",")) {
            	moduleNames.add(moduleName.trim());
            }
            featureModuleOrderMap.put(feature, moduleNames);
    	}
    }
	
	private void loadFeatureModuleOrder(IFile jsonFile) throws Exception {
		InputStream inputStream = jsonFile.getContents();
		Scanner scanner = new Scanner(inputStream, "UTF-8");
		StringBuilder json = new StringBuilder();

	    while (scanner.hasNextLine()) {
	        json.append(scanner.nextLine());
	    }
	    scanner.close();
        parseJson(json.toString());
	}
	
	private static String getRootContainerName(InteractionFlowModelElement element) {
		InteractionFlowModelElement current = element;
	    while (!(current.eContainer() instanceof InteractionFlowModel)) {
	        current = (InteractionFlowModelElement) current.eContainer();
	    }

	    if (current instanceof NamedElement) {
	    	String currentName = ((NamedElement) current).getName();
	        return currentName.substring(0, 1).toLowerCase() + currentName.substring(1) + ".core";
	    }
	    return current.eClass().getName();
	}

	public static List<InteractionFlowModelElement> orderElements(List<InteractionFlowModelElement> elements) {
		if (featureModuleOrderMap.isEmpty() || currentFeature == "") {
			return elements;
		}

		List<String> moduleOrder = featureModuleOrderMap.get(currentFeature+"|"+currentPage);
		if (moduleOrder == null) {
			moduleOrder = featureModuleOrderMap.get(currentFeature);
		}
		if (moduleOrder == null) {
			return elements;
		}
		Map<String, Integer> moduleIndexMapping = new HashMap<>();
		for (int i = 0; i < moduleOrder.size(); i++) {
			moduleIndexMapping.put(moduleOrder.get(i), i);
		}

		return elements.stream()
	        .sorted(Comparator.comparing(element -> {
	        	String moduleName = getRootContainerName(element);
	        	return moduleIndexMapping.getOrDefault(moduleName, 0);
	        }))
	        .collect(Collectors.toList());
	}
	
	public static void setCurrentFeature(String featureName) {
		currentFeature = featureName;
	}
	
	public static void setCurrentPage(String pageName) {
		currentPage = pageName;
	}

	public static void resetMap() {
	    featureModuleOrderMap = new HashMap<>();
	}
}
