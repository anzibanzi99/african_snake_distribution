ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:4326").setExtent([-47.406115, -38.056801, 81.387768, 47.969025]);
var wms_layers = [];


        var lyr_Basemap_0 = new ol.layer.Tile({
            'title': 'Basemap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://cartodb.com/basemaps/">Map tiles by CartoDB, under CC BY 3.0. Data by OpenStreetMap, under ODbL.</a>',
                url: 'https://a.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}.png'
            })
        });
var format_Snakes_1 = new ol.format.GeoJSON();
var features_Snakes_1 = format_Snakes_1.readFeatures(json_Snakes_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Snakes_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Snakes_1.addFeatures(features_Snakes_1);
var lyr_Snakes_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Snakes_1, 
                style: style_Snakes_1,
                popuplayertitle: 'Snakes',
                interactive: true,
    title: 'Observations of Snakes<br />\
    <img src="styles/legend/Snakes_1_0.png" /> 0 - 0<br />\
    <img src="styles/legend/Snakes_1_1.png" /> 0 - 123<br />\
    <img src="styles/legend/Snakes_1_2.png" /> 123 - 400<br />\
    <img src="styles/legend/Snakes_1_3.png" /> 400 - 1798<br />\
    <img src="styles/legend/Snakes_1_4.png" /> 1798 - 7805<br />' });

lyr_Basemap_0.setVisible(true);lyr_Snakes_1.setVisible(true);
var layersList = [lyr_Basemap_0,lyr_Snakes_1];
lyr_Snakes_1.set('fieldAliases', {'fid': 'fid', 'ADM0_CODE': 'ADM0_CODE', 'ADM0_NAME': 'ADM0_NAME', 'CONTINENT': 'CONTINENT', 'ISO3': 'ISO3', 'ISO2': 'ISO2', 'UNI': 'UNI', 'UNDP': 'UNDP', 'FAOSTAT': 'FAOSTAT', 'GAUL': 'GAUL', 'RIC_ISO3': 'RIC_ISO3', 'REC_ISO3': 'REC_ISO3', 'AFR': 'AFR', 'CEMAC': 'CEMAC', 'CILSS': 'CILSS', 'CRA': 'CRA', 'ECOWAS': 'ECOWAS', 'IGAD': 'IGAD', 'IOC': 'IOC', 'SADC': 'SADC', 'CICOS': 'CICOS', 'ICPAC': 'ICPAC', 'BDMS': 'BDMS', 'MOI': 'MOI', 'puff_adder': 'puff_adder', 'spotted_bush_snake': 'spotted_bush_snake', 'brown_house_snake': 'brown_house_snake', 'total_snakes': 'total_snakes', 'Country': 'Country', 'Snakes': 'Snakes', 'Snake': 'Snake', });
lyr_Snakes_1.set('fieldImages', {'fid': 'TextEdit', 'ADM0_CODE': 'Range', 'ADM0_NAME': 'TextEdit', 'CONTINENT': 'TextEdit', 'ISO3': 'TextEdit', 'ISO2': 'TextEdit', 'UNI': 'TextEdit', 'UNDP': 'TextEdit', 'FAOSTAT': 'TextEdit', 'GAUL': 'TextEdit', 'RIC_ISO3': 'TextEdit', 'REC_ISO3': 'TextEdit', 'AFR': 'Range', 'CEMAC': 'Range', 'CILSS': 'Range', 'CRA': 'Range', 'ECOWAS': 'Range', 'IGAD': 'Range', 'IOC': 'Range', 'SADC': 'Range', 'CICOS': 'Range', 'ICPAC': 'Range', 'BDMS': 'Range', 'MOI': 'Range', 'puff_adder': 'TextEdit', 'spotted_bush_snake': 'TextEdit', 'brown_house_snake': 'TextEdit', 'total_snakes': 'Range', 'Country': '', 'Snakes': '', 'Snake': '', });
lyr_Snakes_1.set('fieldLabels', {'fid': 'hidden field', 'ADM0_CODE': 'hidden field', 'ADM0_NAME': 'hidden field', 'CONTINENT': 'hidden field', 'ISO3': 'hidden field', 'ISO2': 'hidden field', 'UNI': 'hidden field', 'UNDP': 'hidden field', 'FAOSTAT': 'hidden field', 'GAUL': 'hidden field', 'RIC_ISO3': 'hidden field', 'REC_ISO3': 'hidden field', 'AFR': 'hidden field', 'CEMAC': 'hidden field', 'CILSS': 'hidden field', 'CRA': 'hidden field', 'ECOWAS': 'hidden field', 'IGAD': 'hidden field', 'IOC': 'hidden field', 'SADC': 'hidden field', 'CICOS': 'hidden field', 'ICPAC': 'hidden field', 'BDMS': 'hidden field', 'MOI': 'hidden field', 'puff_adder': 'hidden field', 'spotted_bush_snake': 'hidden field', 'brown_house_snake': 'hidden field', 'total_snakes': 'hidden field', 'Country': 'inline label - always visible', 'Snakes': 'hidden field', 'Snake': 'inline label - always visible', });
lyr_Snakes_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});