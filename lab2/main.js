// import "./lib/three.js";

function getBox(w, h, d)
{
    let geometry = new THREE.BoxGeometry(w, h, d);
    let material = new THREE.MeshPhongMaterial({
        color: 'rgb(120, 120, 120)'
    });
    let mesh = new THREE.Mesh(geometry, material);
    mesh.castShadow = true;
    return mesh;
}

function getBoxGrid(amount, separationMultiplier) {
    var group = new THREE.Group();
    for (var i=0; i<amount; i++) {
        var obj = getBox(1, 1, 1);
        obj.position.x = i * separationMultiplier;
        obj.position.y = obj.geometry.parameters.height/2;
        group.add(obj);
        for (var j=1; j<amount; j++) {
        var obj = getBox(1, 1, 1);
        obj.position.x = i * separationMultiplier;
        obj.position.y = obj.geometry.parameters.height/2;
        obj.position.z = j * separationMultiplier;
        group.add(obj);
        }
    }
    group.position.x = -(separationMultiplier * (amount-1))/2;
    group.position.z = -(separationMultiplier * (amount-1))/2;
    return group;
}

function getPlane(size)
{
    let geometry = new THREE.PlaneGeometry(size, size);
    let material = new THREE.MeshPhongMaterial({
        color: 'rgb(120, 120, 120)',
        side: THREE.DoubleSide
    });
    let mesh = new THREE.Mesh(geometry, material);
    mesh.receiveShadow = true;
    return mesh;
}

function getPointLight(intensity)
{
    let light = new THREE.PointLight(0xffffff, intensity);
    light.castShadow = true;
    return light;
}

function getSpotLight(intensity)
{
    var light = new THREE.SpotLight(0xffffff, intensity);
    light.castShadow = true;
    light.shadow.bias = 0.001;
    light.shadow.mapSize.width = 2048;
    light.shadow.mapSize.height = 2048;
    return light;
}

function getSphere(size)
{
    let geometry = new THREE.SphereGeometry(size, size);
    let material = new THREE.MeshBasicMaterial({
        color: 'rgb(255, 255, 255)'
    });
    return new THREE.Mesh(geometry, material);
}

function update(renderer, scene, camera, controls)
{
    renderer.render(scene, camera);
    controls.update();
    requestAnimationFrame(() => {
        update(renderer, scene, camera, controls);
    });
}

function init()
{
    var scene = new THREE.Scene();
    var gui = new dat.GUI();
    var enableFog = false;
    let plane = getPlane(20);
    let spotLight = getSpotLight(1);
    let sphere = getSphere(0.05);
    let boxGrid = getBoxGrid(10, 1.5);
    var camera = new THREE.PerspectiveCamera(50, window.innerWidth/window.innerHeight, 1, 1000);
    var renderer = new THREE.WebGLRenderer();
    let controls = new THREE.OrbitControls(camera, renderer.domElement);
    
    if (enableFog)
        scene.fog = new THREE.FogExp2(0xffffff, 0.2);
    plane.name = 'plane-1';
    plane.rotation.x = Math.PI / 2;
    spotLight.position.y = 4;
    spotLight.intensity = 2;
    scene.add(plane);
    spotLight.add(sphere);
    scene.add(spotLight);
    scene.add(boxGrid);

    gui.add(spotLight, 'intensity', 0, 10);
    gui.add(spotLight.position, 'x', 0, 20);
    gui.add(spotLight.position, 'y', 0, 20);
    gui.add(spotLight.position, 'z', 0, 20);
    gui.add(spotLight, 'penumbra', 0, 1);
    camera.position.x = 1;
    camera.position.y = 2;
    camera.position.z = 5;
    camera.lookAt(new THREE.Vector3(0, 0, 0));
    renderer.shadowMap.enable = true;
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor('rgb(120, 120, 120)');
    document.getElementById('webgl').appendChild(renderer.domElement);
    update(renderer, scene, camera, controls);
    // renderer.render(scene, camera);
}

init()
