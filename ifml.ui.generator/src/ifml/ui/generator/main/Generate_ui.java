/*******************************************************************************
 * Copyright (c) 2008, 2012 Obeo.
 * All rights reserved. This program and the accompanying materials
 * are made available under the terms of the Eclipse Public License v1.0
 * which accompanies this distribution, and is available at
 * http://www.eclipse.org/legal/epl-v10.html
 * 
 * Contributors:
 *     Obeo - initial API and implementation
 *******************************************************************************/
package ifml.ui.generator.main;

import java.io.File;
import java.io.IOException;
import java.net.URL;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collection;
import java.util.HashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import org.eclipse.acceleo.engine.event.IAcceleoTextGenerationListener;
import org.eclipse.acceleo.engine.generation.strategy.IAcceleoGenerationStrategy;
import org.eclipse.acceleo.engine.service.AbstractAcceleoGenerator;
import org.eclipse.emf.common.util.BasicMonitor;
import org.eclipse.emf.common.util.EList;
import org.eclipse.emf.common.util.Monitor;
import org.eclipse.emf.common.util.URI;
import org.eclipse.emf.ecore.EObject;
import org.eclipse.emf.ecore.EStructuralFeature.Setting;
import org.eclipse.emf.ecore.resource.ResourceSet;
import org.eclipse.emf.ecore.util.EcoreUtil;

import DOP_Extension.Delta;
import DOP_Extension.DeltaModuleDefinition;
import IFML.Core.Annotation;
import IFML.Core.IFMLModel;
import IFML.Core.IFMLModule;
import IFML.Core.IFMLPort;
import IFML.Core.InteractionFlow;
import IFML.Core.InteractionFlowElement;
import IFML.Core.InteractionFlowModel;
import IFML.Core.InteractionFlowModelElement;
import IFML.Core.ModuleDefinition;
import IFML.Core.NamedElement;
import IFML.Core.NavigationFlow;
import IFML.Core.PortDefinition;
import IFML.Core.ViewContainer;
import IFML.Core.ViewElementEvent;
import IFML.Core.impl.IFMLModelImpl;
import IFML.Extensions.IFMLMenu;
import ifml.ui.generator.Activator;
import ifml.ui.generator.services.ConsolePrinter;
import ifml.ui.generator.services.FeatureModuleOrderer;
import ifml.ui.generator.services.Watermark;

/**
 * Entry point of the 'Generate_ui' generation module.
 *
 * @generated
 */
public class Generate_ui extends AbstractAcceleoGenerator {
    /**
     * The name of the module.
     *
     * @generated NOT
     */
    public static final String MODULE_FILE_NAME = "/ifml/ui/generator/main/generate_ui";
    
    /**
     * The name of the templates that are to be generated.
     *
     * @generated
     */
    public static final String[] TEMPLATE_NAMES = { "generateElement", "generateElementModule", "generateMenuAndRoutes" };
    
    private static Pattern selectedFeatureRegex;
    
    /**
     * The list of properties files from the launch parameters (Launch configuration).
     *
     * @generated
     */
    private List<String> propertiesFiles = new ArrayList<String>();
    
    public static void setSelectedRegex(String pattern) {
    	selectedFeatureRegex = Pattern.compile(pattern, Pattern.CASE_INSENSITIVE);
    }
    
    @Override
    protected URL findModuleURL(String moduleName) {
    	// TODO Auto-generated method stub
    	URL moduleURL = super.findModuleURL(moduleName);
    	if (moduleURL == null) {
			moduleURL = super.findModuleURL("/bin" + moduleName);
		}
    	return moduleURL;
    }

    /**
     * Allows the public constructor to be used. Note that a generator created
     * this way cannot be used to launch generations before one of
     * {@link #initialize(EObject, File, List)} or
     * {@link #initialize(URI, File, List)} is called.
     * <p>
     * The main reason for this constructor is to allow clients of this
     * generation to call it from another Java file, as it allows for the
     * retrieval of {@link #getProperties()} and
     * {@link #getGenerationListeners()}.
     * </p>
     *
     * @generated
     */
    public Generate_ui() {
        // Empty implementation
    }

    /**
     * This allows clients to instantiates a generator with all required information.
     * 
     * @param modelURI
     *            URI where the model on which this generator will be used is located.
     * @param targetFolder
     *            This will be used as the output folder for this generation : it will be the base path
     *            against which all file block URLs will be resolved.
     * @param arguments
     *            If the template which will be called requires more than one argument taken from the model,
     *            pass them here.
     * @throws IOException
     *             This can be thrown in three scenarios : the module cannot be found, it cannot be loaded, or
     *             the model cannot be loaded.
     * @generated
     */
    public Generate_ui(URI modelURI, File targetFolder,
            List<? extends Object> arguments) throws IOException {
        initialize(modelURI, targetFolder, arguments);
    }

    /**
     * This allows clients to instantiates a generator with all required information.
     * 
     * @param model
     *            We'll iterate over the content of this element to find Objects matching the first parameter
     *            of the template we need to call.
     * @param targetFolder
     *            This will be used as the output folder for this generation : it will be the base path
     *            against which all file block URLs will be resolved.
     * @param arguments
     *            If the template which will be called requires more than one argument taken from the model,
     *            pass them here.
     * @throws IOException
     *             This can be thrown in two scenarios : the module cannot be found, or it cannot be loaded.
     * @generated
     */
    public Generate_ui(EObject model, File targetFolder,
            List<? extends Object> arguments) throws IOException {
        initialize(model, targetFolder, arguments);
    }
    
    /**
     * This can be used to launch the generation from a standalone application.
     * 
     * @param args
     *            Arguments of the generation.
     * @generated
     */
    public static void main(String[] args) {
        try {
            if (args.length < 2) {
                System.out.println("Arguments not valid : {model, folder}.");
            } else {
                URI modelURI = URI.createFileURI(args[0]);
                File folder = new File(args[1]);
                
                List<String> arguments = new ArrayList<String>();
                
                /*
                 * If you want to change the content of this method, do NOT forget to change the "@generated"
                 * tag in the Javadoc of this method to "@generated NOT". Without this new tag, any compilation
                 * of the Acceleo module with the main template that has caused the creation of this class will
                 * revert your modifications.
                 */

                /*
                 * Add in this list all the arguments used by the starting point of the generation
                 * If your main template is called on an element of your model and a String, you can
                 * add in "arguments" this "String" attribute.
                 */
                
                Generate_ui generator = new Generate_ui(modelURI, folder, arguments);
                
                /*
                 * Add the properties from the launch arguments.
                 * If you want to programmatically add new properties, add them in "propertiesFiles"
                 * You can add the absolute path of a properties files, or even a project relative path.
                 * If you want to add another "protocol" for your properties files, please override 
                 * "getPropertiesLoaderService(AcceleoService)" in order to return a new property loader.
                 * The behavior of the properties loader service is explained in the Acceleo documentation
                 * (Help -> Help Contents).
                 */
                 
                for (int i = 2; i < args.length; i++) {
                    generator.addPropertiesFile(args[i]);
                }
                
                generator.doGenerate(new BasicMonitor());
            }
        } catch (IOException e) {
            e.printStackTrace();
        }
    }

    /**
     * Launches the generation described by this instance.
     * 
     * @param monitor
     *            This will be used to display progress information to the user.
     * @throws IOException
     *             This will be thrown if any of the output files cannot be saved to disk.
     * @generated
     */
    @Override
    public void doGenerate(Monitor monitor) throws IOException {
        /*
         * TODO if you wish to change the generation as a whole, override this. The default behavior should
         * be sufficient in most cases. If you want to change the content of this method, do NOT forget to
         * change the "@generated" tag in the Javadoc of this method to "@generated NOT". Without this new tag,
         * any compilation of the Acceleo module with the main template that has caused the creation of this
         * class will revert your modifications. If you encounter a problem with an unresolved proxy during the
         * generation, you can remove the comments in the following instructions to check for problems. Please
         * note that those instructions may have a significant impact on the performances.
         */

        //org.eclipse.emf.ecore.util.EcoreUtil.resolveAll(model);

        /*
         * If you want to check for potential errors in your models before the launch of the generation, you
         * use the code below.
         */

        //if (model != null && model.eResource() != null) {
        //    List<org.eclipse.emf.ecore.resource.Resource.Diagnostic> errors = model.eResource().getErrors();
        //    for (org.eclipse.emf.ecore.resource.Resource.Diagnostic diagnostic : errors) {
        //        System.err.println(diagnostic.toString());
        //    }
        //}

        super.doGenerate(monitor);
    }
    
    /**
     * If this generator needs to listen to text generation events, listeners can be returned from here.
     * 
     * @return List of listeners that are to be notified when text is generated through this launch.
     * @generated
     */
    @Override
    public List<IAcceleoTextGenerationListener> getGenerationListeners() {
        List<IAcceleoTextGenerationListener> listeners = super.getGenerationListeners();
        /*
         * TODO if you need to listen to generation event, add listeners to the list here. If you want to change
         * the content of this method, do NOT forget to change the "@generated" tag in the Javadoc of this method
         * to "@generated NOT". Without this new tag, any compilation of the Acceleo module with the main template
         * that has caused the creation of this class will revert your modifications.
         */
        return listeners;
    }
    
    /**
     * If you need to change the way files are generated, this is your entry point.
     * <p>
     * The default is {@link org.eclipse.acceleo.engine.generation.strategy.DefaultStrategy}; it generates
     * files on the fly. If you only need to preview the results, return a new
     * {@link org.eclipse.acceleo.engine.generation.strategy.PreviewStrategy}. Both of these aren't aware of
     * the running Eclipse and can be used standalone.
     * </p>
     * <p>
     * If you need the file generation to be aware of the workspace (A typical example is when you wanna
     * override files that are under clear case or any other VCS that could forbid the overriding), then
     * return a new {@link org.eclipse.acceleo.engine.generation.strategy.WorkspaceAwareStrategy}.
     * <b>Note</b>, however, that this <b>cannot</b> be used standalone.
     * </p>
     * <p>
     * All three of these default strategies support merging through JMerge.
     * </p>
     * 
     * @return The generation strategy that is to be used for generations launched through this launcher.
     * @generated
     */
    @Override
    public IAcceleoGenerationStrategy getGenerationStrategy() {
        return super.getGenerationStrategy();
    }
    
    /**
     * This will be called in order to find and load the module that will be launched through this launcher.
     * We expect this name not to contain file extension, and the module to be located beside the launcher.
     * 
     * @return The name of the module that is to be launched.
     * @generated NOT
     */
    @Override
    public String getModuleName() {
        return MODULE_FILE_NAME;
    }
    
    /**
     * If the module(s) called by this launcher require properties files, return their qualified path from
     * here.Take note that the first added properties files will take precedence over subsequent ones if they
     * contain conflicting keys.
     * 
     * @return The list of properties file we need to add to the generation context.
     * @see java.util.ResourceBundle#getBundle(String)
     * @generated
     */
    @Override
    public List<String> getProperties() {
        /*
         * If you want to change the content of this method, do NOT forget to change the "@generated"
         * tag in the Javadoc of this method to "@generated NOT". Without this new tag, any compilation
         * of the Acceleo module with the main template that has caused the creation of this class will
         * revert your modifications.
         */

        /*
         * TODO if your generation module requires access to properties files, add their qualified path to the list here.
         * 
         * Properties files can be located in an Eclipse plug-in or in the file system (all Acceleo projects are Eclipse
         * plug-in). In order to use properties files located in an Eclipse plugin, you need to add the path of the properties
         * files to the "propertiesFiles" list:
         * 
         * final String prefix = "platform:/plugin/";
         * final String pluginName = "org.eclipse.acceleo.module.sample";
         * final String packagePath = "/org/eclipse/acceleo/module/sample/properties/";
         * final String fileName = "default.properties";
         * propertiesFiles.add(prefix + pluginName + packagePath + fileName);
         * 
         * With this mechanism, you can load properties files from your plugin or from another plugin.
         * 
         * You may want to load properties files from the file system, for that you need to add the absolute path of the file:
         * 
         * propertiesFiles.add("C:\Users\MyName\MyFile.properties");
         * 
         * If you want to let your users add properties files located in the same folder as the model:
         *
         * if (EMFPlugin.IS_ECLIPSE_RUNNING && model != null && model.eResource() != null) { 
         *     propertiesFiles.addAll(AcceleoEngineUtils.getPropertiesFilesNearModel(model.eResource()));
         * }
         * 
         * To learn more about Properties Files, have a look at the Acceleo documentation (Help -> Help Contents).
         */
        return propertiesFiles;
    }
    
    /**
     * Adds a properties file in the list of properties files.
     * 
     * @param propertiesFile
     *            The properties file to add.
     * @generated
     * @since 3.1
     */
    @Override
    public void addPropertiesFile(String propertiesFile) {
        this.propertiesFiles.add(propertiesFile);
    }
    
    /**
     * This will be used to get the list of templates that are to be launched by this launcher.
     * 
     * @return The list of templates to call on the module {@link #getModuleName()}.
     * @generated
     */
    @Override
    public String[] getTemplateNames() {
        return TEMPLATE_NAMES;
    }
    
    /**
     * This can be used to update the resource set's package registry with all needed EPackages.
     * 
     * @param resourceSet
     *            The resource set which registry has to be updated.
     * @generated
     */
    @Override
    public void registerPackages(ResourceSet resourceSet) {
        super.registerPackages(resourceSet);
        if (!isInWorkspace(org.eclipse.uml2.uml.UMLPackage.class)) {
            resourceSet.getPackageRegistry().put(org.eclipse.uml2.uml.UMLPackage.eINSTANCE.getNsURI(), org.eclipse.uml2.uml.UMLPackage.eINSTANCE);
        }
        if (!isInWorkspace(org.eclipse.emf.ecp.view.spi.categorization.model.VCategorizationPackage.class)) {
            resourceSet.getPackageRegistry().put(org.eclipse.emf.ecp.view.spi.categorization.model.VCategorizationPackage.eINSTANCE.getNsURI(), org.eclipse.emf.ecp.view.spi.categorization.model.VCategorizationPackage.eINSTANCE);
        }
        if (!isInWorkspace(IFML.Core.CorePackage.class)) {
            resourceSet.getPackageRegistry().put(IFML.Core.CorePackage.eINSTANCE.getNsURI(), IFML.Core.CorePackage.eINSTANCE);
        }
        if (!isInWorkspace(org.eclipse.emf.ecore.xml.namespace.XMLNamespacePackage.class)) {
            resourceSet.getPackageRegistry().put(org.eclipse.emf.ecore.xml.namespace.XMLNamespacePackage.eINSTANCE.getNsURI(), org.eclipse.emf.ecore.xml.namespace.XMLNamespacePackage.eINSTANCE);
        }
        if (!isInWorkspace(DOP_Extension.DOP_ExtensionPackage.class)) {
            resourceSet.getPackageRegistry().put(DOP_Extension.DOP_ExtensionPackage.eINSTANCE.getNsURI(), DOP_Extension.DOP_ExtensionPackage.eINSTANCE);
        }
        
        /*
         * If you want to change the content of this method, do NOT forget to change the "@generated"
         * tag in the Javadoc of this method to "@generated NOT". Without this new tag, any compilation
         * of the Acceleo module with the main template that has caused the creation of this class will
         * revert your modifications.
         */
        
        /*
         * If you need additional package registrations, you can register them here. The following line
         * (in comment) is an example of the package registration for UML.
         * 
         * You can use the method  "isInWorkspace(Class c)" to check if the package that you are about to
         * register is in the workspace.
         * 
         * To register a package properly, please follow the following conventions:
         *
         * If the package is located in another plug-in, already installed in Eclipse. The following content should
         * have been generated at the beginning of this method. Do not register the package using this mechanism if
         * the metamodel is located in the workspace.
         *  
         * if (!isInWorkspace(UMLPackage.class)) {
         *     // The normal package registration if your metamodel is in a plugin.
         *     resourceSet.getPackageRegistry().put(UMLPackage.eNS_URI, UMLPackage.eINSTANCE);
         * }
         * 
         * If the package is located in another project in your workspace, the plugin containing the package has not
         * been register by EMF and Acceleo should register it automatically. If you want to use the generator in
         * stand alone, the regular registration (seen a couple lines before) is needed.
         * 
         * To learn more about Package Registration, have a look at the Acceleo documentation (Help -> Help Contents).
         */
    }

    /**
     * This can be used to update the resource set's resource factory registry with all needed factories.
     * 
     * @param resourceSet
     *            The resource set which registry has to be updated.
     * @generated
     */
    @Override
    public void registerResourceFactories(ResourceSet resourceSet) {
        super.registerResourceFactories(resourceSet);
        /*
         * If you want to change the content of this method, do NOT forget to change the "@generated"
         * tag in the Javadoc of this method to "@generated NOT". Without this new tag, any compilation
         * of the Acceleo module with the main template that has caused the creation of this class will
         * revert your modifications.
         */
        
        /*
         * TODO If you need additional resource factories registrations, you can register them here. the following line
         * (in comment) is an example of the resource factory registration.
         *
         * If you want to use the generator in stand alone, the resource factory registration will be required.
         *  
         * To learn more about the registration of Resource Factories, have a look at the Acceleo documentation (Help -> Help Contents). 
         */ 
        
        // resourceSet.getResourceFactoryRegistry().getExtensionToFactoryMap().put(XyzResource.FILE_EXTENSION, XyzResource.Factory.INSTANCE);
        
        /*
         * Some metamodels require a very complex setup for standalone usage. For example, if you want to use a generator
         * targetting UML models in standalone, you NEED to use the following:
         */ 
        // UMLResourcesUtil.init(resourceSet)
    }
    
    @Override
    protected void postInitialize() {
    	// TODO Auto-generated method stub
    	super.postInitialize();
    	
    	if (selectedFeatureRegex != null) {
    		ConsolePrinter.println("SelectedFeature: " + selectedFeatureRegex.toString());
    		LocalDate today = LocalDate.now();
            int year = today.getYear();
            int month = today.getMonthValue();
            int day = today.getDayOfMonth();
    		new Watermark("3.11.1", year, month, day);
    		
    		FeatureModuleOrderer.resetMap();
    		URI modelURI = getModel().eResource().getURI();
    		new FeatureModuleOrderer(modelURI);
    		
        	IFMLModel ifmlModel = (IFMLModel) getModel();
        	InteractionFlowModel interactionFlowModel = ifmlModel.getInteractionFlowModel();
        	List<InteractionFlowModelElement> homeArr = new ArrayList<InteractionFlowModelElement>();
        	EList<InteractionFlowModelElement> ifmlElements = interactionFlowModel.getInteractionFlowModelElements();
        	InteractionFlowModelElement[] filteredFeatureArray = ifmlElements.stream().filter(element -> {
        		if (element instanceof IFMLMenu) {
        			IFMLMenu ifmlMenu = (IFMLMenu) element;
        			ifmlMenu.setIsLandmark(isMatched(ifmlMenu));
        			filterMenu(ifmlMenu);
        			filterFeature(ifmlMenu);
        		} else if (element instanceof ViewContainer) {
        			ViewContainer viewContainer = (ViewContainer) element;
        			filterDelta(viewContainer);
        			if (viewContainer.getName().equalsIgnoreCase("home")) homeArr.add(viewContainer);
        			return isMatched(viewContainer);
        		}
        		return true;
        	}).toArray(InteractionFlowModelElement[]::new);
        	
        	LinkedHashSet<InteractionFlowModelElement> filteredLain = new LinkedHashSet();
        	
        	for(InteractionFlowModelElement element: ifmlElements) {
        		if (element instanceof IFMLMenu) {
        			IFMLMenu ifmlMenu = (IFMLMenu) element;
        			ifmlMenu.setIsLandmark(isMatched(ifmlMenu));
        			filteredLain.addAll(filterFeature(ifmlMenu));
        		}else if (element instanceof ViewContainer) {
        			ViewContainer viewContainer = (ViewContainer) element;
        			if (viewContainer.getName().equalsIgnoreCase("home")) homeArr.add(viewContainer);
        			if(isMatched(viewContainer)) filteredLain.add(viewContainer);
        		}
        	}
        	
        	List<InteractionFlowModelElement> filteredFeature = new ArrayList(filteredLain); 
        	
        	for(InteractionFlowModelElement e: filteredFeature) {
        		ConsolePrinter.println("Feature used: " + e.toString());
        	}
        	ConsolePrinter.println("\n------------\n");
        	ifmlElements.clear();
        	for(InteractionFlowModelElement e: filteredFeatureArray) {
        		ConsolePrinter.println("Feature: " + e.toString());
        	}

        	ifmlElements.addAll(filteredFeature);
        	ifmlElements.addAll(homeArr);
		}
    	
    	selectedFeatureRegex = null;
    }
    
    /**
     * Set isLandmark to false for feature's IFMLMenu when it's not listed in SelectedFeature
     * 
     * @param IFMLMenu
     *            IFMLMenu's element to be filtered
     */
    private void filterMenu(IFMLMenu elements) {
    	for (EObject element: elements.eContents()) {
    		if (element instanceof IFMLMenu) {
    			IFMLMenu menu = (IFMLMenu) element;
    			if (!menu.eContents().isEmpty()) {
    				filterMenu(menu);
    			}
    			menu.setIsLandmark(isMatched(menu));
    		}
    	}
    }
    
    private boolean haveSubmenu(IFMLMenu elements) {
    	for (EObject element: elements.eContents()) {
    		if (element instanceof IFMLMenu) {
    			return true;
    		}
    	}
    	return false;
    }
    
    private List<InteractionFlowModelElement> filterFeature(IFMLMenu elements) {
    	List<InteractionFlowModelElement> featureList= new ArrayList();
    	featureList.add(elements);
    	if(!haveSubmenu(elements)) {
            filterFeatureFromMenu(elements, featureList);
    	}
        for (EObject element: elements.eContents()) {
    	    if (element instanceof IFMLMenu) {
    			IFMLMenu menu = (IFMLMenu) element;
    			if (!menu.eContents().isEmpty()) {
    				if(isMatched(menu)) {
    					filterFeatureFromMenu(menu, featureList);
    				}
    				filterFeature(menu);
    			}
    		}
    	}
    	return featureList;

    }

    private void filterFeatureFromMenu(IFMLMenu elements, List<InteractionFlowModelElement> featureList){
        for (EObject el: elements.eContents()) {
            if(el instanceof ViewElementEvent) {
                ConsolePrinter.println("Event in menu2 : " + el.toString());
                ViewElementEvent event = (ViewElementEvent) el;
                for(EObject nav: event.eContents()) {
                    if(nav instanceof NavigationFlow) {
                        filterFeatureFromNavigationFlow((NavigationFlow) nav, featureList);
                        ConsolePrinter.println();
                    }
                }
            }
        }
    }

    private void filterFeatureFromNavigationFlow(NavigationFlow navFlow, List<InteractionFlowModelElement> featureList){
        ConsolePrinter.println("Nav in menu : " + navFlow.toString());
        InteractionFlowElement target = (InteractionFlowElement) navFlow.getTargetInteractionFlowElement();
        ConsolePrinter.println("target: "+ target.toString());
        if(target.eContainer() instanceof ViewContainer) {
            ViewContainer targetContainer = (ViewContainer) target.eContainer();
            targetContainer.setIsXOR(true);
            ConsolePrinter.println("container: " + targetContainer);
            addToFeatureList((InteractionFlowModelElement) targetContainer, featureList, navFlow);
            if(targetContainer instanceof Delta) {
                Delta deltaTarget = (Delta) targetContainer;
                ConsolePrinter.println("core: " + deltaTarget.getUses());
                ConsolePrinter.println("coreContainer: " + deltaTarget.getUses().eContainer());
            } 
        } else {
            InteractionFlowModelElement targetContainer = (InteractionFlowModelElement) target.eContainer();
            ConsolePrinter.println("module Definition: " +  targetContainer);
            addToFeatureList(targetContainer, featureList, navFlow);
        }
    }
    
    private void addToFeatureList(InteractionFlowModelElement targetContainer, List<InteractionFlowModelElement> featureList, NavigationFlow nav){
    	for (Annotation annotation : targetContainer.getAnnotations()) {
    		if (annotation.getText().equals("AddedFeature")) {
    			if (isMatched(targetContainer)) {
    		    	EcoreUtil.resolveAll(targetContainer.eResource());
    				ConsolePrinter.println("addedFeature: " + targetContainer);
    				featureList.addAll(filterModule(targetContainer));
	    			removeAllElements(notGeneratedViewElementEvent);
	    		} else {
	    			EcoreUtil.remove(nav);
	    		}
    			return;
    		}
    	}
    	featureList.add(targetContainer);
		featureList.addAll(filterModule(targetContainer));
		removeAllElements(notGeneratedViewElementEvent);
    }

    public static HashMap<String, NavigationFlow> navFlowMap= new HashMap<String, NavigationFlow>();
    public static List<InteractionFlowElement> notGeneratedModule = new ArrayList<InteractionFlowElement>();
    private List<InteractionFlowModelElement> filterModule(InteractionFlowModelElement elements){
    	List<InteractionFlowModelElement> featureList= new ArrayList();
    	
    	if (elements instanceof ModuleDefinition && isMatched(elements)) {
            featureList.add(elements);
        }
    	
    	for(EObject obj: elements.eContents()) {
    		if(obj instanceof IFMLModule) {
    			IFMLModule module = (IFMLModule) obj;
    			ModuleDefinition moduleDefinition = (ModuleDefinition) module.getModuleDefinition();
    			
    			if (!hasEventWithMatchingFeature(module)) {
    				notGeneratedModule.add(module);
    				continue;
    			}

    			featureList.add((InteractionFlowModelElement) moduleDefinition);
    			for (EObject ob: moduleDefinition.eContents()) {
    				if(ob instanceof PortDefinition) {
    					ConsolePrinter.println("PORTDEF1" + ((PortDefinition) ob).getName());
    					ConsolePrinter.println(ob.toString());
    					String portDefName = ((PortDefinition) ob).getName();
    					featureList.add((InteractionFlowModelElement) ob);
    					for(EObject e: ob.eContents()) {
    						ConsolePrinter.println("IN PORTDEF= " + portDefName);
    						ConsolePrinter.println(e.toString());
    						if(e instanceof NavigationFlow) {
    							ConsolePrinter.println("IN PORTDEF NavFlow" + ((PortDefinition) ob));
    							navFlowMap.put(portDefName.toLowerCase(), (NavigationFlow) e);
    							ConsolePrinter.println("TargetPort = " + ((NavigationFlow) e).getTargetInteractionFlowElement().getAnnotations().get(0).getText());
    						}
    					}
    				}
    			}
    		}
    	}
    	removeAllElements(notGeneratedModule);
    	ConsolePrinter.println("halo" + navFlowMap.toString());
    	return featureList;
    	
    }
    
    public NavigationFlow getNav(String portName) {
    	ConsolePrinter.println(navFlowMap.toString());
    	return navFlowMap.get(portName.toLowerCase());
    }
    
    private void filterDelta(ViewContainer viewContainer) {
    	for (EObject obj: viewContainer.eContents()) {
    		if (obj instanceof Delta) {
    			Delta delta = (Delta) obj;
    			delta.setIsXOR(isMatched(delta));
    		}
    	}
    }

    public static List<InteractionFlowElement> notGeneratedViewElementEvent = new ArrayList<InteractionFlowElement>();
    private boolean hasEventWithMatchingFeature(IFMLModule module) {
    	Boolean matched = false;
		for (IFMLPort port : module.getPorts()) {
			for (InteractionFlow navFlow : port.getInInteractionFlows()) {
				InteractionFlowElement ob = navFlow.getSourceInteractionFlowElement();
				if (ob instanceof ViewElementEvent) {
					if (!ob.getAnnotations().isEmpty()) {
                        if (isMatched((ViewElementEvent) ob)) {
                            matched = true;
                        } else {
                            notGeneratedViewElementEvent.add(ob);
                        }
                    } else {
                    	matched = true;
                    }
				}	
			}
		}
		return matched;
    }
    
    public void removeAllElements(List<InteractionFlowElement> elements) {
		if (!elements.isEmpty()) {
			EcoreUtil.removeAll(elements);
			elements.clear();
		}
    }
    
    public void removeAllModelElements(List<InteractionFlowModelElement> elements) {
		if (!elements.isEmpty()) {
			EcoreUtil.removeAll(elements);
			elements.clear();
		}
    }
    
    private boolean isMatched(InteractionFlowModelElement element) {
    	String input = "";
    	if (element instanceof ViewContainer) {
    		input = ((ViewContainer) element).getName();
    	} else if (element instanceof ModuleDefinition) {
    		input = ((ModuleDefinition) element).getName();
    	} else if (element instanceof ViewElementEvent) {
    		input = ((ViewElementEvent) element).getAnnotations().get(0).getText();
    	}
		return isMatched(input.replace(" ", ""));
    }
    
    private boolean isMatched(String name) {
    	Matcher matcher = selectedFeatureRegex.matcher(name);
		return matcher.find();
    }
}
