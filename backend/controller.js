import ServiceFile from './service.js'
import express from 'express'


class ControllerFile{
    constructor()
    {
        this.service = new ServiceFile();
    }

    getDataController  = async(req,res)=>{
       try {
        const data = await this.service.getDataService();
        return res.status(data.statusCode).json(data)
        
       } catch (error) {
        return res.status(500).json(error)
        
       }

    }
    
    postDataController  = async(req,res)=>{
       try {
        const body = req.body;
        const data = await this.service.postDataService(body);
        return res.status(data.statusCode).json(data)
        
       } catch (error) {
        return res.status(500).json(error)
        
       }

    }

    updateDataController  = async(req,res)=>{
       try {
        const body = req.body;
        console.log("controller working fine");
        
        const data = await this.service.updateDataService(body);
        return res.status(data.statusCode).json(data)
        
       } catch (error) {
        console.log("controller not working fine");
        return res.status(500).json(error)
        
       }

    }
}

export default ControllerFile