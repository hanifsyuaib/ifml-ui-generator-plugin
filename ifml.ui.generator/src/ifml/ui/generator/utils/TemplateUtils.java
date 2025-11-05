package ifml.ui.generator.utils;

import java.util.Arrays;
import java.util.Map;

public class TemplateUtils {
	static final String TEMPLATE_PATH = "app_example/";
	static String[] templateSelection = {"template1","template2","template3"};
	static final Map<String, Map<String, String>> TEMPLATE_SELECTION = Map.of(
		"React", Map.of(
			"Standard", "standard",
			"Bookshelf", "bookshelf",
			"Cushion", "cushion",
			"Desk", "desk"
		),
		"React Native", Map.of(
			"Standard", "standard"
		)
	);
	
	public static String[] getTemplateSelection(String framework) {
		Map<String, String> frameworkTemplates = TEMPLATE_SELECTION.getOrDefault(framework, TEMPLATE_SELECTION.get("React"));
		String[] templateKeys = frameworkTemplates.keySet().toArray(new String[frameworkTemplates.size()]);
		Arrays.sort(templateKeys);
		return templateKeys;
	}
	
	public static String getValue(String framework, String selectedKey) {
		Map<String, String> frameworkTemplates = TEMPLATE_SELECTION.getOrDefault(framework, TEMPLATE_SELECTION.get("React"));
		return frameworkTemplates.get(selectedKey);
	}
	
	public static String getSelectedTemplatePath(String frameworkFolder, String selection) {
		return TEMPLATE_PATH + frameworkFolder + "/template_" + selection;
	}
}

